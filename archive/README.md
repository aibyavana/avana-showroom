# Archived pages (Dec 2026 repositioning)

These pages were retired from the public site in the 2027 repositioning. The code is kept
here, outside `src/routes/`, so it is not built or served, but it can be restored.

| File | Was live at | Now |
|---|---|---|
| `routes/ai-by-avana.tsx` | `/ai-by-avana` | 301 redirect to `/consulting#technology` |
| `routes/market-hitch.tsx` | `/market-hitch` | 301 redirect to `/` |
| `consulting-ai-sections.tsx` | `/consulting` (AI Strategy offering + "Bring AI in-house" program) | removed from the page |

Components used only by these pages are still in `src/components/` (unused, untouched):
`ScoreModal`, `DiyAuditModal`, `ConsultCallModal`, `GoldNetwork`, `NodeNetwork`, `RadialSystem`,
`WaitlistModal`, and the related server code in `src/lib/` (score engine, kit fulfilment, PayPal).

## To restore a page
1. Delete the redirect file at `src/routes/<name>.tsx`.
2. `git mv archive/routes/<name>.tsx src/routes/<name>.tsx`
3. Re-add the nav item / sitemap entry, then `npm run build && npx wrangler deploy`.

Full pre-change site: git tag `pre-repositioning-2027`.
