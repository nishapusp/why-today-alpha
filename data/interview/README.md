# Interview preparation data

Feeds /interview-prep. After any edit run `node scripts/validate-interview.js`.

- `questions.json`: `scales` is the scale being interviewed for (1 to 5). Exactly one option has `ok: true`.
  Do not let the right option always be the longest one. Update `checkedOn` only after re-checking the facts.
- `banks.json`: standalone results for one quarter and the same quarter a year earlier. `null` means not found; never
  estimate. Say in `notes` when a figure is worked out, from a news report only, or on a different basis.
- `changes.json`: dated changes ahead, each linked to a question. Move an item out once it is in force, and never list a
  draft or Bill as final.

When to refresh:
- Bank results: after each quarter (mid-January, April-May, mid-July, mid-October). Questions in the `performance`
  topic quote these figures in their text, so update them together.
- Monetary policy: after each MPC meeting (next: 3 to 5 February 2027).
- Dated rules to re-check: fraud compensation (1 January 2027), ECL, Basel weights and control heads (1 April 2027),
  the governance Bill, UPI merchant charge, five-day week.

Spoken answers (`/api/interview-prep/answer`):
- Needs `GEMINI_API_KEY`. Signed-in users only. Limits: `INTERVIEW_DAILY_PER_USER` (default 5) and
  `INTERVIEW_DAILY_TOTAL` (default 200). Only daily counts are stored, never recordings or answers.
- Feedback is judged against `questions.json` and `banks.json`, so keeping those correct keeps the feedback correct.
