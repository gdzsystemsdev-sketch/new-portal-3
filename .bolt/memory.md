# Project memory

## Product intent & audience

- "Mini Cookies" Agency Admin Portal — internal admin dashboard for a talent/creator agency; not public-facing.
- Built incrementally, section by section. Completed: Dashboard, Statistics, Payouts. Remaining pages (Schedule, Staff, Onboarding, Competitions, Library, Tasks) are empty scaffolding.
- Strictly no fabricated data — all states start at zero/empty until real entries/CSVs are imported or the user acts; derived figures come from the real Statistics ledger.

## Brand personality & voice

- Minimalist, modern dark-mode SaaS aesthetic; crisp and understated rather than decorative.
- Wordmark "Mini Cookies." with the trailing period accented in pink.

## Visual design & UX direction

- Palette: pure black (#000000) canvas; elevated cards #0A0A0A / #111111 with thin subtle borders; deep pink (#FF1493) accent for active nav/pills, primary actions, highlights, thin progress bars, and selected filter chips; white primary text; muted gray (#888888) secondary labels.
- Box-based card layout, generous spacing, rounded corners; uppercase small labels for KPI/ledger headers.
- Top bar: brand far left; 9 NavLinks (pink active state) center/left; "Meetings" slide-over and Logout far right. Responsive mobile → desktop.
- Placeholder pages: title + 1-line subtitle + 2 empty dark container cards.
- Statistics layout pattern: header with pink "+ Import CSV / Log Entry" + "Edit Optional Platforms" → dark filter bar card (date-range popovers, quick period pills, platform filters grouped Streaming / Off-Platforms / Subscription Pages) → 5 KPI boxes → Revenue Over Time card (Gross, Agency Cut, Models' Take) → platform breakdown cards → model breakdown cards (initial badge, name, days logged, tokens, gross, agency earnings, payout, thin pink bar) → "All Entries" ledger with model filter pills and exact column order: DATE | MODEL | TOKENS (STREAMING) | OFF-PLATFORM (USD) | SUBSCRIPTION PAGE (USD) | TOTAL GROSS (USD) | AGENCY SPLIT (USD) | NET MODEL PAYOUT (USD).
- Payouts layout pattern: top filter bar card (model pills for "All Models (Total)" + dashboard roster; platform selector with All Platforms toggle, category batch buttons, individual chips) → 4 equal KPI boxes (Total Gross, Agency Share, Net Model Payout, Issued vs. Remaining) → Per-Platform Breakdown grid (All Platforms / Only Selected toggle; clickable cards toggle filter, show category, gross/net, status pill, advance-status + proof controls) → Manual Payout Control Ledger (Withdrawn/Pending toggle, 4-step workflow: Funds Processing → Ready for Request → Payout Requested → Payment Issued; "Issue Payment" modal captures transaction hash / receipt ID / note and shows saved-proof indicator) → Payment Configuration & Routing cards per creator (method: Bank Wire/ACH, USDT, BTC, Paxum, Revolut; account/wallet details; verification badge; per-category routing rules; "+ Edit Payment Details" modal).
- Modal pattern reused across configurators/importers: clean dark modal, immediate label updates on save, drag-and-drop multi-CSV + manual entry side by side with live split preview; imported files retained in an "Imported Files" list for audit re-download; per-row delete + CSV export in ledger.
- Platform rosters: Streaming = Stripchat, Chaturbate, MyFreeCams + 2 optional; Off-Platform = WhatsApp, Telegram, Snapchat + 2 optional; Subscription = OnlyFans, Fansly + 2 optional; optional names sync from Statistics config.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind classes, lucide-react icons, `@/` path alias (per `.bolt/prompt` global instructions).
- React Router; each page its own file in `src/pages/`. Routes/nav order: Dashboard `/dashboard`, Statistics `/statistics`, Payouts `/payouts`, Schedule, Staff, Onboarding, Competitions, Library, Tasks. `/` → `/dashboard`; unknown routes fall back to dashboard.
- Dashboard (`Dashboard.tsx`) is locked — do not alter; its creator roster (Sara, Amy) drives Payouts model pills and Statistics breakdowns. Never modify other completed pages when building a new one.
- Supabase-backed (via migrations): Statistics entries, optional platform names, stored CSV audit files, and now payout statuses, payment proof, and creator payment configurations — all persist across reloads; stats computed from DB, never hardcoded.
- Optional platform names are admin-editable and persist; saved labels propagate to filters, breakdowns, and import forms.
- Agency split percentage is editable; splits (gross/agency/model) calculated at entry/CSV ingest; Payouts derives Net Payout from Statistics.
- Payout statuses default to "Funds Processing"; payment cards show "No payment details saved yet" until configured.
- Avoid adding data or features to remaining placeholder pages until the user populates each section.

## Open questions & assumptions

- Logout is a placeholder; no authentication flow exists.
- Meetings slide-over content beyond placeholder boxes is undetermined.
- Functionality of Schedule, Staff, Onboarding, Competitions, Library, Tasks is undefined — to be specified per section.
- Payment proof verification is manual (user-attached hash/receipt); no automated payout processing.
- Environment note: startup "missing Supabase URL" error was the preview racing env injection; resolves on refresh.