# The Samey wall

A small noticeboard that sits under a game, where players post short notes straight onto the page.
It runs on Cloudflare's free plan: a Worker (`worker.js`) with a D1 database, and Turnstile to stop bots.
Nothing here is served from samey.uk itself apart from `/wall.js`, the part that draws the wall on a page.

How it keeps out rubbish:

- **Turnstile**: a robot check that loads only when someone starts writing.
- **No links**: posts containing a web address are refused.
- **Rate limit**: 5 posts per 10 minutes and 20 a day from the same connection.
- **Reports**: three reports from different players hide a post until you look at it.
- **Blocked words**: an optional list you set yourself.
- **Moderation page**: you can hide or delete any post from your phone.

IP addresses are never stored. The Worker keeps only a salted, scrambled code made from them, which is enough to rate-limit and count reports.

## One-time setup (in the Cloudflare dashboard, about 15 minutes)

Cloudflare moves its menus around now and then, so the names below may differ slightly.

1. **Make the database.** Go to Storage & Databases, then D1, and create a database called `samey-wall`. There's no need to create any tables, because the Worker does that itself.
2. **Make the robot check.** Go to Turnstile and add a widget called `Samey wall`, with hostname `samey.uk` and mode Managed. Keep the **site key** and the **secret key** it gives you.
3. **Make the Worker.** Go to Workers & Pages, choose Create, then Create Worker, name it `samey-wall` and deploy the starter code. Then choose **Edit code**, replace everything with the contents of `worker.js`, and deploy again.
4. **Connect the database.** In the Worker's Settings, under Bindings, add a **D1 database** with variable name `DB` and pick `samey-wall`.
5. **Add the settings.** In the Worker's Settings, under Variables and secrets, add:
   - `TURNSTILE_SECRET` as a **Secret**: the secret key from step 2
   - `ADMIN_KEY` as a **Secret**: a long password you'll use to moderate
   - `IP_SALT` as a **Secret**: any long random jumble of letters and numbers
   - `ALLOWED_ORIGINS` as **Text**: `https://samey.uk`
   - `BLOCKED_WORDS` as **Text** (optional): words to refuse, separated by commas

   Do not add `SKIP_TURNSTILE`. It exists only for local testing.
6. **Check it.** Open the Worker's address, something like `https://samey-wall.yourname.workers.dev`. It should say "Samey wall is running."
7. **Switch it on.** Put the Worker's address and the Turnstile **site key** into `API` and `SITEKEY` at the top of `/wall.js`. Both are public, so it's fine to keep them there.

## Moderating

Open `https://samey-wall.yourname.workers.dev/admin` on any device and enter your `ADMIN_KEY`. You'll see the newest posts first, with reported and hidden posts dashed. **Hide** takes a post off the page, and **Show** puts it back and clears its reports. **Delete** removes a post for good.

## Putting the wall on a page

```html
<div id="wall"></div>
<script src="/wall.js"></script>
<script>SameyWall.mount('#wall', { page: 'snug/2026-12-15', title: 'The Snug noticeboard', prompt: 'Know a real pub we missed?' })</script>
```

`page` is any label made of lower-case letters, numbers and hyphens, with an optional `/` and a second part, so you can have one wall per game or one per day. Until `API` is filled in, the wall stays hidden.

## Testing it locally

`wrangler.toml` in this folder runs the Worker on your own machine with a throwaway database. Run `npx wrangler dev --local` and Turnstile is skipped. That file is for testing only; the live Worker is set up through the dashboard as above.
