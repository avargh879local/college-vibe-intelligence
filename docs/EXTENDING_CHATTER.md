# Extending Chatter and Forum Signals

## 1) Add manual curated chatter (fastest)
Edit:
- `src/data/chatter-seed.ts`

Each item needs:
- `collegeId`
- `source` + `sourceUrl`
- `postedAt`
- short `text`
- `topics`
- `sentiment`

This is the safest way to keep quality high and avoid rumor spam.

## 2) Enable live Reddit fetch (optional)
Set environment variables:

```bash
REDDIT_CLIENT_ID=...
REDDIT_CLIENT_SECRET=...
REDDIT_USER_AGENT='college-vibe-intelligence/0.1 (by /u/your_reddit_username)'
```

Then call:
- `GET /api/chatter/<collegeId>?live=1`

Without credentials, the API falls back to seeded chatter.

## 3) Where the UI renders chatter
- `src/components/chatter-marquee.tsx`
- `src/app/colleges/[id]/page.tsx`

## 4) Score explanations
- `Vibe Score` and `Love Score` explanation blocks are in:
  - `src/app/page.tsx`
  - `src/app/colleges/[id]/page.tsx`

## 5) Add AI summarization later (optional)
Use OpenAI or Claude API to summarize chatter into:
- top 3 positive themes
- top 3 concerns
- one-sentence weekly summary

Recommended: run summarization offline in a cron job and store results in DB, not at request time.
