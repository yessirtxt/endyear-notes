# 💌 End-Year Notes

A festive little website where friends can leave you end-of-year notes, styled with
**13 fonts, 12 card designs, any ink color, hundreds of emojis, draggable/animated stickers & badges, and GIFs**.

## Run locally

Needs [Node.js 18+](https://nodejs.org) — zero dependencies, no `npm install`.

```powershell
$env:OWNER_NAME = "Your Name"
$env:ADMIN_KEY  = "pick-a-secret"   # lets you delete notes at /?admin=pick-a-secret
node server.js
```

Open http://localhost:3000. Locally, notes are saved to `data/notes.json`.

## Environment variables

| Variable | Purpose |
|---|---|
| `OWNER_NAME` | Name shown in "Leave a note for ___" |
| `ADMIN_KEY` | Secret for deleting notes (`/?admin=KEY`) |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Store notes in a free [Upstash](https://upstash.com) Redis DB (needed on hosts without a persistent disk, e.g. Render free) |
| `GIPHY_API_KEY` | Optional — enables GIF search |

## Deploy (Render, free)

1. Push these files to a GitHub repo.
2. Render → New → Web Service → pick the repo. Build command: *(empty)*, Start command: `node server.js`, Instance: Free.
3. Add the environment variables above.
