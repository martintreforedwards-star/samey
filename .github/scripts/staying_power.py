"""Rank the games by staying power, from Cloudflare Web Analytics.

This repo is public, so its workflow logs and reports are too. Visitors' country, browser,
system and device are only used in memory to count likely regulars. Never print or save them:
only per-game totals may leave this script.
"""
import csv, datetime as dt, json, math, os, re, sys, urllib.error, urllib.request
from collections import defaultdict
from statistics import mean, median

API = "https://api.cloudflare.com/client/v4"
LIMIT = 5000
SETTLE = 7        # days from launch left out, so launch-week posts don't count
MIN_SETTLED = 7   # days needed after that before a game is ranked
RARE_VISITS = 2   # a combination with more site visits than this on a typical day is too common to use
MIN_DAYS = 4      # a likely regular turns up on at least this many days...
MIN_SHARE = 1 / 3  # ...and on at least this share of the game's days

# The day each game joined the games bar, for games with no "added" date in daily.js (from its git history).
# Games in neither place launched before these.
LAUNCHED = {
    "natter": "2026-10-19", "roots": "2026-10-20", "rizz": "2026-10-29", "babel": "2026-10-29",
    "rhymey": "2026-10-29", "phoney": "2026-10-29", "idiomy": "2026-10-29", "incipit": "2026-10-31",
    "versed": "2026-11-03", "gamey": "2026-11-15", "dodo": "2026-11-21", "inkling": "2026-11-21",
    "forsooth": "2026-11-22", "gaggle": "2026-11-22", "fixy": "2026-11-23", "mispelt": "2026-11-23",
    "mither": "2026-11-25", "twixt": "2026-11-26", "doornail": "2026-11-26", "splash": "2026-11-29",
    "diachrony": "2026-11-29",
}

QUERY = """query($acc: String!, $day: Date!) { viewer { accounts(filter: {accountTag: $acc}) {
  rumPageloadEventsAdaptiveGroups(filter: {date: $day}, limit: %d, orderBy: [count_DESC]) {
    count sum { visits } dimensions { requestHost requestPath refererHost
      countryName userAgentBrowser userAgentOS deviceType } } } } }""" % LIMIT


def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None,
                                 headers={"Authorization": f"Bearer {os.environ['CF_API_TOKEN']}",
                                          "Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)


def read_games(path="daily.js"):
    """{path on the site: (name, launch date or None)} from the GAMES list."""
    games = {}
    with open(path, encoding="utf-8") as f:
        for line in f:
            m = re.match(r'\s*\{ id: "(\w+)", name: "([^"]+)", href: "([^"]+)"', line)
            if m:
                added = re.search(r'added: "([\d-]+)"', line)
                day = added.group(1) if added else LAUNCHED.get(m.group(1))
                games[m.group(3)] = (m.group(2), dt.date.fromisoformat(day) if day else None)
    if not games:
        sys.exit("Couldn't find the list of games in daily.js.")
    return games


def is_ours(host):
    return host == "samey.uk" or host.endswith(".samey.uk")


def clean(path):
    path = re.sub(r"index\.html$", "", path or "/")
    return path if path.endswith("/") else path + "/"


def analyse(by_day, games, exclude=""):
    """by_day: {date: [rows from Cloudflare]}. Returns one dict of totals per game."""
    days = sorted(by_day)
    views = defaultdict(lambda: defaultdict(int))     # game -> day -> views
    outside = defaultdict(int)                        # game -> views from links on other sites
    seen = defaultdict(lambda: defaultdict(set))      # game -> combination -> days
    site = defaultdict(lambda: defaultdict(int))      # combination -> day -> visits to the whole site
    for day, rows in by_day.items():
        for row in rows:
            d = row["dimensions"]
            browser = d["userAgentBrowser"] or ""
            if not is_ours(d["requestHost"] or "") or (exclude and exclude.lower() in browser.lower()):
                continue
            combo = (d["countryName"], browser, d["userAgentOS"], d["deviceType"])
            site[combo][day] += row["sum"]["visits"]
            game = clean(d["requestPath"])
            if game not in games:
                continue
            views[game][day] += row["count"]
            seen[game][combo].add(day)
            if d["refererHost"] and not is_ours(d["refererHost"]):
                outside[game] += row["count"]
    rare = {c for c, v in site.items() if mean(v.values()) <= RARE_VISITS}

    out = []
    for game, (name, launch) in games.items():
        live = [d for d in days if not launch or d >= launch]
        if not live:
            continue
        settled = [d for d in live if not launch or (d - launch).days >= SETTLE]
        n = [views[game][d] for d in settled]
        total = sum(views[game][d] for d in live)
        half = len(n) // 2
        ranked = len(settled) >= MIN_SETTLED
        need = max(MIN_DAYS, math.ceil(len(live) * MIN_SHARE))
        out.append({
            "game": name, "launched": launch.isoformat() if launch else "", "ranked": ranked,
            "days_live": len(live), "views": total, "settled_days": len(settled),
            "typical_day": median(n) if ranked else None,
            "busiest_day": max(views[game][d] for d in live),
            "days_opened_pct": round(100 * sum(x > 0 for x in n) / len(n)) if ranked else None,
            "earlier_avg": round(mean(n[:half]), 1) if ranked else None,
            "recent_avg": round(mean(n[-half:]), 1) if ranked else None,
            "outside_pct": round(100 * outside[game] / total) if total else 0,
            "likely_regulars": sum(c in rare and len(s & set(live)) >= need for c, s in seen[game].items()),
        })
    out.sort(key=lambda g: (not g["ranked"], -(g["typical_day"] or 0), -(g["recent_avg"] or 0), -g["views"]))
    return out


def report(games, days, notes):
    lines = [f"## Staying power, {min(days)} to {max(days)} ({len(days)} days)", ""]
    lines += [f"> **Note:** {n}\n" for n in notes]
    lines += ["| # | Game | Typical day | Busiest day | Days opened | Average: earlier, then recent | From other sites | Likely regulars |",
              "|---:|---|---:|---:|---:|---:|---:|---:|"]
    for i, g in enumerate([g for g in games if g["ranked"]], 1):
        lines.append(f"| {i} | {g['game']} | {g['typical_day']:g} | {g['busiest_day']} | {g['days_opened_pct']}% | "
                     f"{g['earlier_avg']:g}, {g['recent_avg']:g} | {g['outside_pct']}% | {g['likely_regulars']} |")
    new = [g for g in games if not g["ranked"]]
    if new:
        lines += ["", "### Too new to rank", "", "| Game | Launched | Days live | Views |", "|---|---|---:|---:|"]
        lines += [f"| {g['game']} | {g['launched']} | {g['days_live']} | {g['views']} |" for g in new]
    lines += ["", "### How to read this", "",
              f"- **Typical day** is the middle day's page views. Typical day, days opened and the averages leave out each game's first {SETTLE} days.",
              "- **Likely regulars** is a guess, not a count of people: unusual mixes of country, browser, system and device "
              "that keep coming back. It misses anyone on a common phone or browser, and can mistake several people for one.",
              "- **Samey** shares its page with the home page, so its figures include people just passing through.",
              "- Days run midnight to midnight UTC."]
    return "\n".join(lines)


def main():
    span = int(os.environ.get("DAYS") or 28)
    exclude = (os.environ.get("EXCLUDE_BROWSER") or "").strip()
    games = read_games()
    account = os.environ.get("CF_ACCOUNT_ID") or ""
    if not account:
        res = call(f"{API}/accounts?per_page=5").get("result") or []
        if not res:
            sys.exit("Couldn't find your account ID. Add it as a secret called CF_ACCOUNT_ID.")
        account = res[0]["id"]

    by_day, notes, failed, full = {}, [], [], []
    today = dt.datetime.now(dt.timezone.utc).date()
    for i in range(1, span + 1):
        day = today - dt.timedelta(days=i)
        try:
            out = call(f"{API}/graphql", {"query": QUERY, "variables": {"acc": account, "day": day.isoformat()}})
            error = out["errors"][0].get("message") if out.get("errors") else None
        except urllib.error.URLError as e:
            error = str(e)
        if error:
            print(f"{day}: {error}")
            failed.append(day)
            continue
        rows = out["data"]["viewer"]["accounts"][0]["rumPageloadEventsAdaptiveGroups"]
        if len(rows) >= LIMIT:
            full.append(day)
        by_day[day] = rows
    if not by_day:
        sys.exit("Cloudflare didn't return any days. The messages above say why.")
    if failed:
        notes.append(f"Cloudflare gave no figures for {len(failed)} of the {span} days, so they are left out.")
    if full:
        notes.append(f"{len(full)} busy days hit the {LIMIT}-row limit, so their quieter pages are undercounted.")
    step = math.gcd(*(r["count"] for rows in by_day.values() for r in rows))
    if step > 1:
        notes.append(f"Every figure is a multiple of {step}, so Cloudflare is estimating from a sample. "
                     "Treat small differences, and the likely regulars, as unreliable.")
    if exclude:
        notes.append(f"Browsers with \"{exclude}\" in the name are left out.")

    results = analyse(by_day, games, exclude)
    with open("staying-power.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(results[0]))
        w.writeheader()
        w.writerows(results)
    text = report(results, list(by_day), notes)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as f:
            f.write(text + "\n")
    print(text)


if __name__ == "__main__":
    main()
