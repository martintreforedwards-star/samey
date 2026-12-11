"""List every page's views from Cloudflare Web Analytics (beyond the dashboard's top 15)."""
import csv, datetime as dt, json, os, sys, urllib.request

TOKEN = os.environ["CF_API_TOKEN"]
DAYS = int(os.environ.get("DAYS") or 30)
API = "https://api.cloudflare.com/client/v4"


def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None,
                                 headers={"Authorization": f"Bearer {TOKEN}",
                                          "Content-Type": "application/json"})
    with urllib.request.urlopen(req) as r:
        return json.load(r)


account = os.environ.get("CF_ACCOUNT_ID") or ""
if not account:
    res = call(f"{API}/accounts?per_page=5").get("result") or []
    if not res:
        sys.exit("Couldn't find your account ID. Add it as a secret called CF_ACCOUNT_ID.")
    account = res[0]["id"]

QUERY = """query($acc: String!, $day: Date!) { viewer { accounts(filter: {accountTag: $acc}) {
  rumPageloadEventsAdaptiveGroups(filter: {date: $day}, limit: 5000, orderBy: [count_DESC]) {
    count sum { visits } dimensions { requestHost requestPath } } } } }"""

totals = {}
today = dt.date.today()
for i in range(1, DAYS + 1):
    day = (today - dt.timedelta(days=i)).isoformat()
    out = call(f"{API}/graphql", {"query": QUERY, "variables": {"acc": account, "day": day}})
    if out.get("errors"):
        print(f"{day}: {out['errors'][0].get('message')}")
        continue
    for row in out["data"]["viewer"]["accounts"][0]["rumPageloadEventsAdaptiveGroups"]:
        d = row["dimensions"]
        host = d["requestHost"] or ""
        if not host.endswith("samey.uk"):
            continue  # skip other sites, e.g. playtheroute.uk
        path = d["requestPath"] or "/"
        if "." not in path.rsplit("/", 1)[-1] and not path.endswith("/"):
            path += "/"  # count /versed and /versed/ together
        key = ("samey.uk", path)
        views, visits = totals.get(key, (0, 0))
        totals[key] = (views + row["count"], visits + row["sum"]["visits"])

rows = sorted(totals.items(), key=lambda kv: -kv[1][0])
with open("page-views.csv", "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["host", "page", "page_views", "visits"])
    for (host, path), (views, visits) in rows:
        w.writerow([host, path, views, visits])

lines = [f"## Page views, last {DAYS} days ({len(rows)} pages)", "",
         "| Page | Page views | Visits |", "|---|---:|---:|"]
lines += [f"| {host}{path} | {v} | {vi} |" for (host, path), (v, vi) in rows]
summary = os.environ.get("GITHUB_STEP_SUMMARY")
if summary:
    with open(summary, "a") as f:
        f.write("\n".join(lines) + "\n")
print("\n".join(lines))
