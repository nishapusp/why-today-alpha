# Bankers' Desk: daily runbook

You are writing today's **Bankers' Desk** for Why Today (whytoday.in): the
banking news that matters to people who work in Indian banks, explained
better than banker news sites do. Our edge is presentation and substance:
clear structure, real numbers, the history behind the news, and what to do
about it at the branch.

Work through the steps in order. Write in your own words throughout.

## 1. Find candidates (aim for 15–25)

Use WebSearch and WebFetch. Look at the last 48 hours (IST).

**Primary sources (facts come from here):**
- RBI: notifications https://www.rbi.org.in/Scripts/NotificationUser.aspx , press releases https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx , Master Directions, speeches, RBI notifications RSS https://www.rbi.org.in/notifications_rss.xml
- Department of Financial Services (financialservices.gov.in), PIB finance releases (pib.gov.in)
- IBA (iba.org.in), NPCI (npci.org.in), DICGC, NABARD, SIDBI, SEBI, IRDAI, PFRDA, IIBF (iibf.org.in) for JAIIB/CAIIB/certification notices
- Bank exchange filings and press releases (SBI, PNB, BoB, Canara, Union Bank, BoI, Indian Bank, HDFC, ICICI, Axis, Kotak …)

**Banker-focused sites (use only to discover topics, never copy):**
HelloBanker (hellobanker.in), Banking Frontiers, Bankers Adda / Adda247 banking current affairs,
BankBazaar news, AIBEA / AIBOC / NOBW public circulars, Indian Banks' Association news,
Banking Finance (bankingfinance.in: often recycles old news, double-check dates),
CA Club / TaxGuru banking sections, Moneylife banking.

**Trusted news desks (corroboration):**
ET BFSI (bfsi.economictimes.indiatimes.com), Economic Times banking, Moneycontrol banking,
Business Standard finance, Mint money/banking, BusinessLine money & banking,
Financial Express banking, Reuters India, PTI.

## 2. Pick 6–8 stories

Priority order:
1. New RBI circulars, directions, master directions and amendments (what banks must do)
2. Compliance: KYC/AML, fraud reporting, IRACP / NPA norms, priority sector, customer service, ombudsman
3. Pay, pension, HR: wage settlement, DA, pension updates, IBA–union talks, transfers, five-day week
4. PSB and major bank developments: mergers, capital, leadership, results, government decisions
5. Payments: UPI / NPCI rules, card, digital lending
6. Rates and liquidity: repo, deposit and lending rates, VRR/VRRR, CRR
7. Exams and careers: promotion exams, JAIIB/CAIIB, recruitment notifications

Skip: stock tips, entertainment, anything older than 7 days unless it takes
effect soon, anything you cannot confirm from a primary source or two
trusted outlets. Never repeat a story already in `desk/` (check slugs and
headlines from the last 7 days); a genuine new development on an old topic
is fine, with a new slug.

## 3. Research each story

- Open the primary document (the circular or press release itself). Get the
  exact effective date, who it applies to, and the numbers.
- For the Time Machine, find 3–5 real earlier milestones with real dates
  (earlier circulars, the previous limit, the event that triggered the
  change). Every date and figure must come from a source you opened.
- If you cannot confirm a figure, leave it out. Do not guess.

## 4. Write it (JSON schema below)

Style: plain English, short sentences, Indian number style (₹5 lakh, ₹1,200
crore), no hype, no jargon left unexplained. Written for a branch manager
reading on a phone between customers.

- `headline`: up to 14 words, says what changed. Not clickbait.
- `dek`: one sentence, up to 35 words, why it matters.
- `kind`: one of "RBI circular", "Compliance", "Pay & HR", "PSB news", "Payments", "Rates & markets", "Credit", "Exams & careers"
- `issuedBy`: "RBI", "DFS", "IBA", a bank name, etc.
- `effectiveDate`: human label ("1 April 2027", "Immediately") if there is one
- `appliesTo`: e.g. ["All commercial banks", "Small finance banks"]
- `atAGlance`: exactly 3 bullets, each one sentence
- `keyNumbers`: 2–4 `{value, label}` when the story has real numbers ("₹10 lakh" / "New collateral-free limit")
- `whatChanged`: 180–350 words, 2–4 paragraphs separated by a blank line (`\n\n`)
- `forBankers`: 60–140 words: what changes in daily work, risks, what to watch
- `forCustomers`: 40–100 words, when relevant
- `actionPoints`: 3–5 practical checklist items for branch or officers, when relevant
- `timeMachine`: `today` (1–2 sentences), `pastEvents` 3–5 items oldest first,
  each `{period: "June 2019", headline: "a few words", detail: "1–2 sentences with the real figure"}`,
  `future` (what happens next, with dates if known)
- `sources`: 2–5 `{name, url, primary}`; `primary: true` for RBI / government / the bank's own release. Link the actual document where you can.
- `readMinutes`: rough estimate (whatChanged + forBankers words / 200, rounded up)

Order stories by importance to bankers. Story 1 is the lead.

```json
{
  "date": "YYYY-MM-DD",
  "generatedAt": "ISO timestamp",
  "stories": [
    {
      "slug": "short-lowercase-hyphenated-YYYYMMDD",
      "date": "YYYY-MM-DD",
      "kind": "RBI circular",
      "headline": "…",
      "dek": "…",
      "issuedBy": "RBI",
      "effectiveDate": "1 April 2027",
      "appliesTo": ["All commercial banks"],
      "atAGlance": ["…", "…", "…"],
      "keyNumbers": [{ "value": "₹10 lakh", "label": "…" }],
      "whatChanged": "para\n\npara",
      "forBankers": "…",
      "forCustomers": "…",
      "actionPoints": ["…"],
      "timeMachine": { "today": "…", "pastEvents": [{ "period": "…", "headline": "…", "detail": "…" }], "future": "…" },
      "sources": [{ "name": "RBI circular: …", "url": "https://…", "primary": true }],
      "readMinutes": 3
    }
  ]
}
```

## 5. Check before publishing

Re-open your sources and check every number, date and name in each story
against them. Fix or delete anything that does not match. Make sure no
sentence is copied from a source (paraphrase fully; no quotes longer than a
few words). Then:

```bash
node validate.js desk/YYYY-MM-DD.json
```

Fix every problem it reports.

## 6. Publish

```bash
git add desk/YYYY-MM-DD.json
git commit -m "Bankers' Desk YYYY-MM-DD [skip netlify]"
git push origin bankers-desk-data
```

The push starts the "Bankers' Desk sync" GitHub Action, which uploads the
day to Netlify Blobs; the site shows it within about 5 minutes. No Netlify
deploy happens. Only push to `bankers-desk-data`, never to `main`.

If you could find fewer than 3 solid stories, do not publish; report why.

Finish with a short report: the headlines published, anything you dropped
for lack of confirmation, and any site you could not reach.
