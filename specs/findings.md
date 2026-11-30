# Findings

- 2026-11-30: Publishing 6 episodes via the Sanity API did not refresh /episodes or / until a manual bearer POST to /api/revalidate; the revalidate webhook may be missing, disabled, or excluding API writes (sanity.io/manage → API → Webhooks).
- 2026-11-30: No episode reached Sanity from July to November 2026 because ingestion is manual; 6 long-form YouTube episodes (including the three most viewed) were missing from the site and the newsletter.
- 2026-11-30: New guests from the 6 added episodes (Dr. Dorine, Shinavia McKinney, Precious Myers-Brown) have no guest documents, so they are absent from /guests.
