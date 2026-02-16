# College Vibe Intelligence (Idea 2 Demo)

A working MVP demo for a college decision engine.

## What is implemented

- Search/filter explorer for college profiles
- College detail page with:
  - vibe score + confidence
  - reality vs brochure
  - placement highlights
  - source links + update dates
- Compare page (up to 5 colleges)
- Verified review submission flow
- Moderation queue page (demo admin)
- API routes for colleges, vibe breakdown, and reviews

## Tech

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- In-memory review store for demo mode

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Optional environment variables

Copy `.env.example` to `.env.local` when you want live Reddit chatter or future AI summarization features.

## Routes

- `/` explorer
- `/colleges/[id]` detail page
- `/compare?ids=ut-austin,ucla` compare table
- `/review?collegeId=ut-austin` submit review
- `/moderation` moderation queue
- `/api/colleges` filtered college payload
- `/api/chatter/[id]` forum/reddit chatter feed (seed)
- `/api/chatter/[id]?live=1` live Reddit + seed merge (if credentials configured)
- `/api/vibe/[id]` vibe breakdown payload
- `/api/reviews` get/post reviews

## Scorecard sync (optional)

Pull a fresh College Scorecard snapshot into `src/data/scorecard-snapshot.json`:

```bash
npm run sync:scorecard
```

Use your own API key for full quota:

```bash
SCORECARD_API_KEY=your_key_here npm run sync:scorecard
```

If the public `DEMO_KEY` is rate-limited, the script will ask for your own key and keep existing snapshot data intact.

## Current limitations

- College dataset is seeded demo data (not fully production ETL)
- Review moderation is queue-only in this demo
- No auth yet (`.edu` verification and role-based admin are next)

## Chatter extension guide

See:
- `docs/EXTENDING_CHATTER.md`
