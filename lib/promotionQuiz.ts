// Bank promotion exam practice questions (Scale I-VI + Budget & Economy).
// Compiled 18 Dec 2026 from RBI publications, Union Budget 2026-27 documents,
// 16th Finance Commission report and MoSPI data. Current-affairs items
// Banking Updates sets (Jan–Dec 2026) were rewritten from a list of
// monthly update topics and fact-checked where sources conflicted.
// (tag "Current Affairs" / "Budget 2026-27") need refreshing after each MPC
// meeting and Budget; next MPC: 3-5 Feb 2027, next Budget: 1 Feb 2027.

export type QuizQuestion = { t: string; q: string; o: string[]; a: number; e: string };
export type QuizLevel = { id: string; group: "promotion" | "laws" | "updates"; name: string; sub: string; qs: QuizQuestion[] };

export const QUIZ_UPDATED = "18 Dec 2026";

export const QUIZ_LEVELS: QuizLevel[] = [
  {
    "id": "s12",
    "name": "Scale I → II",
    "sub": "JMGS-I to MMGS-II · Banking basics, KYC, NI Act, current affairs",
    "qs": [
      {
        "t": "Regulation",
        "q": "Banks maintain the Cash Reserve Ratio (CRR) under which provision?",
        "o": [
          "Section 24, Banking Regulation Act, 1949",
          "Section 42, RBI Act, 1934",
          "Section 35A, Banking Regulation Act, 1949",
          "Section 17, RBI Act, 1934"
        ],
        "a": 1,
        "e": "CRR is maintained under Section 42 of the RBI Act, 1934. SLR comes under Section 24 of the BR Act, 1949."
      },
      {
        "t": "Regulation",
        "q": "The Statutory Liquidity Ratio (SLR) is prescribed under:",
        "o": [
          "Section 42, RBI Act",
          "Section 24, Banking Regulation Act",
          "Section 45ZA, RBI Act",
          "Section 6, Banking Regulation Act"
        ],
        "a": 1,
        "e": "Section 24 of the BR Act, 1949 requires banks to hold liquid assets (cash, gold, approved securities) as SLR."
      },
      {
        "t": "Credit",
        "q": "A term loan becomes a Non-Performing Asset when interest or instalment stays overdue for more than:",
        "o": [
          "30 days",
          "60 days",
          "90 days",
          "180 days"
        ],
        "a": 2,
        "e": "Under IRAC norms an asset is NPA when interest or principal remains overdue for more than 90 days."
      },
      {
        "t": "NI Act",
        "q": "A cheque is normally valid for payment for how long from its date?",
        "o": [
          "1 month",
          "3 months",
          "6 months",
          "12 months"
        ],
        "a": 1,
        "e": "Under RBI instructions since 1 April 2012, cheques are valid for 3 months from the date of issue."
      },
      {
        "t": "NI Act",
        "q": "Section 138 of the Negotiable Instruments Act, 1881 deals with:",
        "o": [
          "Crossing of cheques",
          "Dishonour of cheque for insufficiency of funds",
          "Holder in due course",
          "Material alteration"
        ],
        "a": 1,
        "e": "Section 138 makes dishonour of a cheque for insufficient funds (or exceeding the arrangement) a criminal offence."
      },
      {
        "t": "NI Act",
        "q": "\"Holder in due course\" is defined in which section of the NI Act?",
        "o": [
          "Section 6",
          "Section 9",
          "Section 13",
          "Section 131"
        ],
        "a": 1,
        "e": "Section 9 defines holder in due course. Section 6 defines cheque, Section 13 negotiable instrument, Section 131 protects the collecting banker."
      },
      {
        "t": "KYC",
        "q": "For high-risk customers, KYC must be updated periodically at least once every:",
        "o": [
          "1 year",
          "2 years",
          "8 years",
          "10 years"
        ],
        "a": 1,
        "e": "RBI KYC Master Direction: high risk every 2 years, medium risk every 8 years, low risk every 10 years."
      },
      {
        "t": "AML",
        "q": "Cash Transaction Reports (CTR) to FIU-IND cover cash transactions:",
        "o": [
          "Above ₹2 lakh",
          "Above ₹5 lakh",
          "Above ₹10 lakh (or integrally connected in a month)",
          "Above ₹50 lakh"
        ],
        "a": 2,
        "e": "Under PMLA rules, cash transactions above ₹10 lakh, or a connected series exceeding that in a month, go in the CTR, filed by the 15th of the next month."
      },
      {
        "t": "KYC",
        "q": "A \"small account\" may not have a balance exceeding, at any point:",
        "o": [
          "₹10,000",
          "₹50,000",
          "₹1 lakh",
          "₹2 lakh"
        ],
        "a": 1,
        "e": "Small account limits: balance ≤ ₹50,000, total credits ≤ ₹1 lakh in a year, withdrawals ≤ ₹10,000 a month."
      },
      {
        "t": "Current Affairs",
        "q": "After the MPC meeting of 2–4 December 2026, the policy repo rate stands at:",
        "o": [
          "5.50%",
          "5.75%",
          "6.00%",
          "6.25%"
        ],
        "a": 2,
        "e": "The MPC raised the repo rate by 50 bps to 6.00% on 4 Dec 2026, citing CPI inflation above the 6% upper tolerance level."
      },
      {
        "t": "Monetary Policy",
        "q": "Which rate forms the floor of the LAF corridor?",
        "o": [
          "Bank Rate",
          "Marginal Standing Facility (MSF)",
          "Standing Deposit Facility (SDF)",
          "Fixed reverse repo"
        ],
        "a": 2,
        "e": "Since April 2022 the SDF is the floor and the MSF is the ceiling. After Dec 2026: SDF 5.75%, repo 6.00%, MSF 6.25%."
      },
      {
        "t": "Monetary Policy",
        "q": "The Bank Rate is aligned with:",
        "o": [
          "Repo rate",
          "SDF rate",
          "MSF rate",
          "Reverse repo rate"
        ],
        "a": 2,
        "e": "The Bank Rate is kept equal to the MSF rate, which is 6.25% after the Dec 2026 policy."
      },
      {
        "t": "Monetary Policy",
        "q": "Under flexible inflation targeting, the CPI inflation target is:",
        "o": [
          "2% ± 1%",
          "4% ± 2%",
          "5% ± 1%",
          "6% ± 2%"
        ],
        "a": 1,
        "e": "The target is 4% CPI inflation with a tolerance band of 2% to 6%, set under Section 45ZA of the RBI Act."
      },
      {
        "t": "General",
        "q": "The Reserve Bank of India started operations on:",
        "o": [
          "1 January 1949",
          "1 April 1935",
          "15 August 1947",
          "1 July 1955"
        ],
        "a": 1,
        "e": "RBI began operations on 1 April 1935 under the RBI Act, 1934, and was nationalised on 1 January 1949."
      },
      {
        "t": "Priority Sector",
        "q": "The overall priority sector lending target for domestic scheduled commercial banks is:",
        "o": [
          "18% of ANBC",
          "32% of ANBC",
          "40% of ANBC or CEOBE, whichever is higher",
          "75% of ANBC"
        ],
        "a": 2,
        "e": "40% of Adjusted Net Bank Credit or Credit Equivalent of Off-Balance-Sheet Exposure, whichever is higher. (75% applies to RRBs and SFBs.)"
      },
      {
        "t": "Priority Sector",
        "q": "The agriculture sub-target within priority sector lending is:",
        "o": [
          "10%",
          "12%",
          "18%",
          "7.5%"
        ],
        "a": 2,
        "e": "Agriculture: 18% of ANBC/CEOBE, which includes 10% for small and marginal farmers."
      },
      {
        "t": "MSME",
        "q": "From 1 April 2026, banks must not take collateral for loans to Micro and Small Enterprises up to:",
        "o": [
          "₹5 lakh",
          "₹10 lakh",
          "₹20 lakh",
          "₹50 lakh"
        ],
        "a": 2,
        "e": "RBI doubled the mandatory collateral-free limit from ₹10 lakh to ₹20 lakh for loans sanctioned or renewed from 1 April 2026. Banks may go up to ₹25 lakh for units with a good track record."
      },
      {
        "t": "Current Affairs",
        "q": "India’s real GDP growth for Q2 FY27 (July–September 2026) was:",
        "o": [
          "7.2%",
          "7.5%",
          "7.9%",
          "8.4%"
        ],
        "a": 2,
        "e": "NSO data released on 30 Nov 2026 showed 7.9% real GDP growth, up from 7.8% in Q1 FY27."
      },
      {
        "t": "Current Affairs",
        "q": "The Union Budget 2026-27 set the fiscal deficit target for FY27 at:",
        "o": [
          "4.0% of GDP",
          "4.3% of GDP",
          "4.4% of GDP",
          "4.8% of GDP"
        ],
        "a": 1,
        "e": "The FY27 fiscal deficit target is 4.3% of GDP, down from 4.4% in FY26."
      },
      {
        "t": "Digital Banking",
        "q": "UPI is developed and operated by:",
        "o": [
          "RBI",
          "NPCI",
          "SEBI",
          "IDRBT"
        ],
        "a": 1,
        "e": "The National Payments Corporation of India (NPCI) launched UPI in 2016."
      }
    ],
    "group": "promotion"
  },
  {
    "id": "s23",
    "name": "Scale II → III",
    "sub": "MMGS-II to MMGS-III · Credit, MSME, recovery, IRAC",
    "qs": [
      {
        "t": "IRAC",
        "q": "For a term loan, SMA-2 means principal or interest is overdue for:",
        "o": [
          "1–30 days",
          "31–60 days",
          "61–90 days",
          "More than 90 days"
        ],
        "a": 2,
        "e": "SMA-0: 1–30 days, SMA-1: 31–60, SMA-2: 61–90. After 90 days the account is NPA."
      },
      {
        "t": "IRAC",
        "q": "A substandard asset becomes doubtful after remaining substandard for:",
        "o": [
          "6 months",
          "12 months",
          "18 months",
          "36 months"
        ],
        "a": 1,
        "e": "Substandard means NPA for up to 12 months. After that it is classified as doubtful."
      },
      {
        "t": "IRAC",
        "q": "Minimum provision on a secured substandard asset is:",
        "o": [
          "10%",
          "15%",
          "25%",
          "40%"
        ],
        "a": 1,
        "e": "15% for secured substandard, 25% for unsecured substandard exposures."
      },
      {
        "t": "IRAC",
        "q": "General provision on standard assets (most loan categories) is:",
        "o": [
          "0.25%",
          "0.40%",
          "1.00%",
          "2.00%"
        ],
        "a": 1,
        "e": "0.40% is the general standard asset provision. Farm credit and SMEs carry 0.25%, CRE 1%."
      },
      {
        "t": "IRAC",
        "q": "A loan for a long-duration crop becomes NPA when the instalment or interest stays overdue for:",
        "o": [
          "One crop season",
          "Two crop seasons",
          "90 days",
          "180 days"
        ],
        "a": 0,
        "e": "Long-duration crops: one crop season. Short-duration crops: two crop seasons."
      },
      {
        "t": "Recovery",
        "q": "The demand notice period under Section 13(2) of SARFAESI is:",
        "o": [
          "30 days",
          "45 days",
          "60 days",
          "90 days"
        ],
        "a": 2,
        "e": "The borrower gets 60 days to discharge liability before the bank can act under Section 13(4)."
      },
      {
        "t": "Recovery",
        "q": "SARFAESI cannot be invoked where the amount outstanding is below:",
        "o": [
          "₹50,000",
          "₹1 lakh",
          "₹10 lakh",
          "₹20 lakh"
        ],
        "a": 1,
        "e": "SARFAESI does not apply to loans below ₹1 lakh, or where the dues are under 20% of principal and interest. Agricultural land is also excluded."
      },
      {
        "t": "Recovery",
        "q": "The minimum claim for filing before a Debts Recovery Tribunal is:",
        "o": [
          "₹10 lakh",
          "₹20 lakh",
          "₹50 lakh",
          "₹1 crore"
        ],
        "a": 1,
        "e": "The pecuniary threshold for DRTs was raised to ₹20 lakh in 2018."
      },
      {
        "t": "Working Capital",
        "q": "Under Tandon Committee Method II, the borrower must fund from long-term sources:",
        "o": [
          "25% of working capital gap",
          "25% of total current assets",
          "20% of projected turnover",
          "33% of current liabilities"
        ],
        "a": 1,
        "e": "Method II: MPBF = 75% of current assets minus current liabilities (excluding bank borrowings). The borrower brings 25% of current assets."
      },
      {
        "t": "Working Capital",
        "q": "Under Method II of lending, the minimum current ratio works out to:",
        "o": [
          "1.00",
          "1.17",
          "1.33",
          "1.50"
        ],
        "a": 2,
        "e": "Funding 25% of current assets from long-term sources gives a minimum current ratio of 1.33:1."
      },
      {
        "t": "Working Capital",
        "q": "Under the Nayak Committee (turnover method), bank finance is:",
        "o": [
          "25% of projected turnover",
          "20% of projected turnover",
          "15% of projected turnover",
          "5% of projected turnover"
        ],
        "a": 1,
        "e": "Working capital need = 25% of projected annual turnover. The bank funds 20% and the borrower’s margin is 5%."
      },
      {
        "t": "MSME",
        "q": "Under the revised MSME definition (effective April 2025), a Micro enterprise has investment and turnover up to:",
        "o": [
          "₹1 cr and ₹5 cr",
          "₹2.5 cr and ₹10 cr",
          "₹10 cr and ₹50 cr",
          "₹25 cr and ₹100 cr"
        ],
        "a": 1,
        "e": "Micro: ≤ ₹2.5 cr investment and ≤ ₹10 cr turnover. Small: ₹25 cr / ₹100 cr. Medium: ₹125 cr / ₹500 cr."
      },
      {
        "t": "MSME",
        "q": "The maximum CGTMSE guarantee cover per eligible borrower is now:",
        "o": [
          "₹2 crore",
          "₹5 crore",
          "₹10 crore",
          "₹20 crore"
        ],
        "a": 2,
        "e": "The ceiling was raised from ₹5 crore to ₹10 crore from 1 April 2025."
      },
      {
        "t": "Priority Sector",
        "q": "The PSL sub-target for weaker sections is:",
        "o": [
          "7.5%",
          "10%",
          "12%",
          "18%"
        ],
        "a": 2,
        "e": "Weaker sections: 12% of ANBC/CEOBE. Small and marginal farmers: 10%. Micro enterprises: 7.5%."
      },
      {
        "t": "Priority Sector",
        "q": "The PSL sub-target for Micro enterprises is:",
        "o": [
          "5%",
          "7.5%",
          "10%",
          "12%"
        ],
        "a": 1,
        "e": "Micro enterprises: 7.5% of ANBC or CEOBE, whichever is higher."
      },
      {
        "t": "Credit Appraisal",
        "q": "Debt Service Coverage Ratio (DSCR) is calculated as:",
        "o": [
          "EBITDA ÷ Total debt",
          "(PAT + Depreciation + Interest on TL) ÷ (Interest on TL + TL instalment)",
          "Current assets ÷ Current liabilities",
          "Net worth ÷ Total outside liabilities"
        ],
        "a": 1,
        "e": "DSCR compares cash available for debt service with the debt service due. Lenders usually look for an average of 1.25 or more."
      },
      {
        "t": "Banking Law",
        "q": "After the Banking Laws (Amendment) Act, 2025, a deposit account can have up to how many nominees?",
        "o": [
          "1",
          "2",
          "4",
          "6"
        ],
        "a": 2,
        "e": "Up to four nominees, either simultaneous or successive, are now allowed for deposit accounts."
      },
      {
        "t": "Current Affairs",
        "q": "In December 2026, the MPC raised the repo rate by how much, and with what stance?",
        "o": [
          "25 bps, neutral",
          "50 bps, calibrated tightening",
          "50 bps, withdrawal of accommodation",
          "35 bps, neutral"
        ],
        "a": 1,
        "e": "The MPC voted 5–1 for a 50 bps hike to 6.00% and kept its \"calibrated tightening\" stance."
      },
      {
        "t": "Current Affairs",
        "q": "Headline CPI inflation for October 2026, which breached the RBI’s upper tolerance limit, was:",
        "o": [
          "5.4%",
          "5.8%",
          "6.1%",
          "6.7%"
        ],
        "a": 2,
        "e": "October 2026 CPI inflation was 6.1%, above the 6% upper tolerance level for the first time in two years."
      },
      {
        "t": "Current Affairs",
        "q": "After the December 2026 policy, the MSF rate is:",
        "o": [
          "5.75%",
          "6.00%",
          "6.25%",
          "6.50%"
        ],
        "a": 2,
        "e": "MSF = repo + 25 bps = 6.25%. The SDF is 5.75%."
      }
    ],
    "group": "promotion"
  },
  {
    "id": "s34",
    "name": "Scale III → IV",
    "sub": "MMGS-III to SMGS-IV · IBC, stressed assets, Basel III, risk",
    "qs": [
      {
        "t": "IBC",
        "q": "The minimum default for a creditor to start CIRP under Section 7 or 9 of IBC is:",
        "o": [
          "₹1 lakh",
          "₹10 lakh",
          "₹1 crore",
          "₹5 crore"
        ],
        "a": 2,
        "e": "The threshold was raised from ₹1 lakh to ₹1 crore in March 2020."
      },
      {
        "t": "IBC",
        "q": "The outer time limit for CIRP, including extensions and litigation, is:",
        "o": [
          "180 days",
          "270 days",
          "330 days",
          "365 days"
        ],
        "a": 2,
        "e": "180 days plus a one-time 90-day extension, with an overall cap of 330 days including litigation time."
      },
      {
        "t": "IBC",
        "q": "A resolution plan needs approval of what share of the Committee of Creditors by voting value?",
        "o": [
          "51%",
          "66%",
          "75%",
          "90%"
        ],
        "a": 1,
        "e": "Under Section 30(4), at least 66% of CoC voting share must approve the plan."
      },
      {
        "t": "Stressed Assets",
        "q": "Under RBI’s Prudential Framework for Resolution of Stressed Assets (June 2019), the review period after default is:",
        "o": [
          "15 days",
          "30 days",
          "60 days",
          "90 days"
        ],
        "a": 1,
        "e": "Lenders must review the account within 30 days of default and may sign an Inter-Creditor Agreement."
      },
      {
        "t": "Stressed Assets",
        "q": "If a resolution plan is not implemented within 180 days of the review period ending, lenders must make additional provision of:",
        "o": [
          "10%",
          "15%",
          "20%",
          "35%"
        ],
        "a": 2,
        "e": "20% additional provision after 180 days, and a further 15% (35% total) if not implemented within 365 days."
      },
      {
        "t": "Risk",
        "q": "Expected Loss (EL) is computed as:",
        "o": [
          "PD + LGD + EAD",
          "PD × LGD × EAD",
          "EAD ÷ PD",
          "LGD × (1 – PD)"
        ],
        "a": 1,
        "e": "EL = Probability of Default × Loss Given Default × Exposure at Default."
      },
      {
        "t": "Basel III",
        "q": "The minimum Common Equity Tier 1 (CET1) ratio for Indian banks, excluding buffers, is:",
        "o": [
          "4.5%",
          "5.5%",
          "7%",
          "8%"
        ],
        "a": 1,
        "e": "RBI prescribes 5.5% CET1, higher than the Basel minimum of 4.5%. Adding the 2.5% CCB takes it to 8%."
      },
      {
        "t": "Basel III",
        "q": "Total minimum capital including the Capital Conservation Buffer for Indian banks is:",
        "o": [
          "9%",
          "10.5%",
          "11.5%",
          "12%"
        ],
        "a": 2,
        "e": "9% minimum CRAR plus 2.5% CCB = 11.5%."
      },
      {
        "t": "Basel III",
        "q": "The minimum Liquidity Coverage Ratio is:",
        "o": [
          "80%",
          "90%",
          "100%",
          "110%"
        ],
        "a": 2,
        "e": "Banks must hold high-quality liquid assets to cover 100% of net cash outflows over a 30-day stress period."
      },
      {
        "t": "Basel III",
        "q": "The minimum leverage ratio for Domestic Systemically Important Banks in India is:",
        "o": [
          "3%",
          "3.5%",
          "4%",
          "5%"
        ],
        "a": 2,
        "e": "4% for D-SIBs and 3.5% for other scheduled commercial banks."
      },
      {
        "t": "Exposure Norms",
        "q": "Under the Large Exposures Framework, exposure to a single counterparty is capped at:",
        "o": [
          "15% of capital funds",
          "20% of Tier 1 capital (25% with Board approval)",
          "25% of total capital",
          "40% of Tier 1 capital"
        ],
        "a": 1,
        "e": "20% of eligible Tier 1 capital, extendable to 25% in exceptional cases with Board approval."
      },
      {
        "t": "Exposure Norms",
        "q": "The exposure limit for a group of connected counterparties is:",
        "o": [
          "20% of Tier 1",
          "25% of Tier 1",
          "40% of Tier 1",
          "50% of capital funds"
        ],
        "a": 1,
        "e": "25% of eligible Tier 1 capital."
      },
      {
        "t": "Wilful Default",
        "q": "Under RBI’s 2024 Master Direction, wilful defaulter proceedings apply to outstanding amounts of:",
        "o": [
          "₹10 lakh and above",
          "₹25 lakh and above",
          "₹1 crore and above",
          "₹5 crore and above"
        ],
        "a": 1,
        "e": "The Master Direction on Treatment of Wilful Defaulters (2024) applies to dues of ₹25 lakh and above."
      },
      {
        "t": "ALM",
        "q": "A negative repricing gap (RSL > RSA) in a time bucket means Net Interest Income will:",
        "o": [
          "Rise when rates rise",
          "Fall when rates rise",
          "Not change with rates",
          "Fall when rates fall"
        ],
        "a": 1,
        "e": "More liabilities than assets reprice, so rising rates push funding costs up faster than asset yields."
      },
      {
        "t": "Basel III",
        "q": "The Internal Capital Adequacy Assessment Process (ICAAP) falls under:",
        "o": [
          "Pillar 1",
          "Pillar 2",
          "Pillar 3",
          "Leverage framework"
        ],
        "a": 1,
        "e": "Pillar 2 (Supervisory Review Process) requires banks to assess capital for all material risks through ICAAP."
      },
      {
        "t": "Expected Credit Loss",
        "q": "Under an Expected Credit Loss approach, Stage 2 assets (significant increase in credit risk) carry:",
        "o": [
          "No provision",
          "12-month ECL",
          "Lifetime ECL",
          "100% write-off"
        ],
        "a": 2,
        "e": "Stage 1: 12-month ECL. Stages 2 and 3: lifetime ECL. RBI is moving banks from incurred-loss to ECL provisioning."
      },
      {
        "t": "Credit Appraisal",
        "q": "In a project loan, a rising TOL/TNW ratio mainly signals:",
        "o": [
          "Better liquidity",
          "Higher dependence on outside funds",
          "Higher profitability",
          "Faster inventory turnover"
        ],
        "a": 1,
        "e": "Total Outside Liabilities to Tangible Net Worth measures leverage. A rising ratio means thinner promoter stake and more risk."
      },
      {
        "t": "Current Affairs",
        "q": "The Budget 2026-27 set the medium-term fiscal anchor as central government debt-to-GDP of:",
        "o": [
          "40% by 2030-31",
          "50 ± 1% by 2030-31",
          "55.6% by 2026-27",
          "60% by 2035"
        ],
        "a": 1,
        "e": "The government targets 50 ± 1% debt-to-GDP by 2030-31. FY27 BE is 55.6%, down from 56.1%."
      },
      {
        "t": "Current Affairs",
        "q": "In December 2026, the RBI projected FY27 real GDP growth at:",
        "o": [
          "6.7%",
          "7.2%",
          "7.5%",
          "8.0%"
        ],
        "a": 2,
        "e": "The Dec 2026 policy raised the FY27 GDP projection to 7.5% and put CPI inflation at 5.3%."
      },
      {
        "t": "Current Affairs",
        "q": "Central government capital expenditure budgeted for FY27 is about:",
        "o": [
          "₹10.9 lakh crore",
          "₹11.1 lakh crore",
          "₹12.2 lakh crore",
          "₹15.0 lakh crore"
        ],
        "a": 2,
        "e": "FY27 capex BE is ₹12.2 lakh crore, about 11.5% above FY26 RE of ₹10.9 lakh crore."
      }
    ],
    "group": "promotion"
  },
  {
    "id": "s45",
    "name": "Scale IV → V",
    "sub": "SMGS-IV to SMGS-V · Macro, treasury, supervision, transmission",
    "qs": [
      {
        "t": "Supervision",
        "q": "Under the PCA framework for banks, a Net NPA ratio at or above which level triggers Risk Threshold 1?",
        "o": [
          "4%",
          "6%",
          "9%",
          "12%"
        ],
        "a": 1,
        "e": "Net NPA of 6% or more (but under 9%) is Risk Threshold 1. The other triggers are capital (CRAR/CET1) and leverage."
      },
      {
        "t": "Economics",
        "q": "The \"impossible trinity\" says a country cannot have all three at once:",
        "o": [
          "Low inflation, high growth, low unemployment",
          "Fixed exchange rate, free capital flows, independent monetary policy",
          "Fiscal surplus, trade surplus, high investment",
          "Low taxes, high spending, low debt"
        ],
        "a": 1,
        "e": "At most two of the three can hold together. India manages capital flows and the rupee partially, which keeps monetary policy room."
      },
      {
        "t": "Treasury",
        "q": "Modified duration of a bond measures:",
        "o": [
          "Time to maturity",
          "Approximate % price change for a 1% change in yield",
          "Coupon frequency",
          "Credit spread"
        ],
        "a": 1,
        "e": "A bond with modified duration 6 loses about 6% of its price if yields rise by 100 bps."
      },
      {
        "t": "Treasury",
        "q": "When G-Sec yields rise, which portfolio suffers the largest mark-to-market loss?",
        "o": [
          "Short-tenor T-bills",
          "Long-duration G-Secs",
          "Floating rate bonds",
          "Call money lending"
        ],
        "a": 1,
        "e": "Longer duration means greater price sensitivity to yield changes, which matters when rates are rising, as in Oct–Dec 2026."
      },
      {
        "t": "Risk",
        "q": "RAROC is calculated as:",
        "o": [
          "Net profit ÷ Total assets",
          "Risk-adjusted return ÷ Economic capital",
          "Interest income ÷ Advances",
          "Operating cost ÷ Income"
        ],
        "a": 1,
        "e": "RAROC measures return per unit of risk capital and is used for risk-based pricing and capital allocation."
      },
      {
        "t": "Basel III",
        "q": "The minimum Net Stable Funding Ratio is:",
        "o": [
          "75%",
          "90%",
          "100%",
          "120%"
        ],
        "a": 2,
        "e": "Available stable funding must be at least 100% of required stable funding over a one-year horizon."
      },
      {
        "t": "Basel III",
        "q": "Under the revised Basel III standardised approach for operational risk, capital equals:",
        "o": [
          "15% of average gross income",
          "Business Indicator Component × Internal Loss Multiplier",
          "Sum of beta-weighted business line incomes",
          "Value-at-Risk × 3"
        ],
        "a": 1,
        "e": "The new approach replaces the Basic Indicator, Standardised and AMA approaches with BIC × ILM."
      },
      {
        "t": "Basel III",
        "q": "The Countercyclical Capital Buffer (CCyB) framework mainly uses which indicator?",
        "o": [
          "CPI inflation",
          "Credit-to-GDP gap",
          "Current account deficit",
          "Gross NPA ratio"
        ],
        "a": 1,
        "e": "The credit-to-GDP gap is the main indicator, with others such as GNPA growth as supporting signals."
      },
      {
        "t": "Economics",
        "q": "The Fisher equation says the nominal interest rate is approximately:",
        "o": [
          "Real rate − inflation",
          "Real rate + expected inflation",
          "Inflation ÷ real rate",
          "Repo rate + spread"
        ],
        "a": 1,
        "e": "i ≈ r + πᵉ. With CPI near 6% and repo at 6%, the ex-post real policy rate is close to zero."
      },
      {
        "t": "Economics",
        "q": "\"Crowding out\" means:",
        "o": [
          "Banks lending only to large firms",
          "Heavy government borrowing pushing up rates and reducing private investment",
          "Foreign banks displacing domestic banks",
          "Excess liquidity lowering yields"
        ],
        "a": 1,
        "e": "Government borrowing competes for the same savings, raising yields and reducing private borrowing."
      },
      {
        "t": "Economics",
        "q": "The \"Twin Balance Sheet\" problem highlighted in the Economic Survey 2016-17 refers to:",
        "o": [
          "Fiscal and current account deficits together",
          "Over-leveraged corporates and stressed bank balance sheets",
          "RBI and government balance sheets",
          "Assets and liabilities mismatch"
        ],
        "a": 1,
        "e": "Stressed corporate balance sheets and stressed bank balance sheets held each other back, which led to IBC and recapitalisation."
      },
      {
        "t": "FEMA",
        "q": "Under the Liberalised Remittance Scheme, a resident individual may remit up to:",
        "o": [
          "USD 100,000 per FY",
          "USD 250,000 per FY",
          "USD 500,000 per FY",
          "USD 1 million per FY"
        ],
        "a": 1,
        "e": "LRS limit is USD 2.5 lakh per financial year for permitted current and capital account transactions."
      },
      {
        "t": "Transmission",
        "q": "Since October 2019, banks must link to an external benchmark all new floating-rate:",
        "o": [
          "Corporate loans above ₹50 crore",
          "Personal/retail loans and loans to MSEs",
          "Export credit only",
          "Agricultural loans only"
        ],
        "a": 1,
        "e": "EBLR applies to floating-rate retail loans and loans to MSEs. That is why the Dec 2026 hike reaches these borrowers quickly."
      },
      {
        "t": "Transmission",
        "q": "The interest rate under an external benchmark must be reset at least once every:",
        "o": [
          "Month",
          "Three months",
          "Six months",
          "Year"
        ],
        "a": 1,
        "e": "At least once every three months."
      },
      {
        "t": "Fraud Governance",
        "q": "In SBI v. Rajesh Agarwal (2023), the Supreme Court held that before classifying an account as fraud, banks must:",
        "o": [
          "Get CBI approval",
          "Give the borrower an opportunity of being heard",
          "Wait for the forensic audit to finish",
          "Obtain an NCLT order"
        ],
        "a": 1,
        "e": "Natural justice applies. RBI’s 2024 Master Directions on fraud risk management now require a show-cause notice and hearing."
      },
      {
        "t": "Digital",
        "q": "Account Aggregators in India are regulated by:",
        "o": [
          "SEBI",
          "MeitY",
          "RBI as NBFC-AA",
          "NPCI"
        ],
        "a": 2,
        "e": "AAs are a category of NBFC licensed by RBI. They move financial data between FIPs and FIUs with the customer’s consent."
      },
      {
        "t": "Monetary Policy",
        "q": "If an MPC vote is tied, the decision is made by:",
        "o": [
          "The senior-most external member",
          "The Governor’s second (casting) vote",
          "The Finance Ministry",
          "Postponing to the next meeting"
        ],
        "a": 1,
        "e": "Under Section 45ZI, the Governor has a casting vote when votes are equal."
      },
      {
        "t": "Current Affairs",
        "q": "The RBI’s FY27 CPI inflation projection in the December 2026 policy is:",
        "o": [
          "4.0%",
          "4.6%",
          "5.3%",
          "6.1%"
        ],
        "a": 2,
        "e": "5.3% for FY27, with Q3 at 6.3% and Q4 at 6.1%. Core inflation is projected at 4.3%."
      },
      {
        "t": "Current Affairs",
        "q": "In Q2 FY27, nominal GDP grew 12.5% against real growth of 7.9%. The gap mainly reflects:",
        "o": [
          "Higher tax collection",
          "The GDP deflator (economy-wide price change)",
          "Exchange rate depreciation alone",
          "Population growth"
        ],
        "a": 1,
        "e": "Nominal ≈ real growth + deflator. A deflator of about 4%+ is consistent with rising price pressure, which the MPC acted on."
      },
      {
        "t": "Basel III",
        "q": "CET1 plus the Capital Conservation Buffer required for Indian banks totals:",
        "o": [
          "5.5%",
          "7%",
          "8%",
          "9%"
        ],
        "a": 2,
        "e": "5.5% CET1 + 2.5% CCB = 8%. D-SIBs need an additional CET1 surcharge on top."
      }
    ],
    "group": "promotion"
  },
  {
    "id": "s56",
    "name": "Scale V → VI",
    "sub": "SMGS-V to TEGS-VI · Strategy, governance, macro-policy, leadership",
    "qs": [
      {
        "t": "Monetary Policy",
        "q": "Under the RBI Act, failure to meet the inflation target means average CPI inflation is:",
        "o": [
          "Above 4% for one quarter",
          "Outside 2–6% for three consecutive quarters",
          "Above 6% for two months",
          "Below 4% for a year"
        ],
        "a": 1,
        "e": "Under Section 45ZN the RBI must then report to the government the reasons, remedial action and expected timeline."
      },
      {
        "t": "Monetary Policy",
        "q": "Who sets the inflation target under Section 45ZA?",
        "o": [
          "RBI Board",
          "Monetary Policy Committee",
          "Central Government, in consultation with RBI",
          "Parliament by resolution"
        ],
        "a": 2,
        "e": "The Central Government sets the target, in consultation with the RBI, once every five years."
      },
      {
        "t": "Current Affairs",
        "q": "Cumulative repo rate increase in the current tightening cycle as of December 2026 is:",
        "o": [
          "25 bps",
          "50 bps",
          "75 bps",
          "100 bps"
        ],
        "a": 2,
        "e": "25 bps in October 2026 (to 5.50%) plus 50 bps in December 2026 (to 6.00%) = 75 bps."
      },
      {
        "t": "Current Affairs",
        "q": "The December 2026 MPC vote on the rate hike was:",
        "o": [
          "Unanimous 6–0",
          "5–1, with one member preferring a 25 bps hike",
          "4–2",
          "3–3, with the Governor’s casting vote"
        ],
        "a": 1,
        "e": "Five members voted for 50 bps. Dr Nagesh Kumar voted for 25 bps."
      },
      {
        "t": "Economics",
        "q": "The Taylor Rule sets the policy rate based on:",
        "o": [
          "Money supply growth only",
          "Inflation gap and output gap",
          "Exchange rate and current account",
          "Fiscal deficit and debt"
        ],
        "a": 1,
        "e": "The policy rate rises when inflation is above target or output is above potential. It is a useful benchmark for judging the MPC’s stance."
      },
      {
        "t": "Economics",
        "q": "A \"liquidity trap\" describes a situation where:",
        "o": [
          "Banks run out of cash",
          "Monetary easing loses effect because rates are near zero and people hoard cash",
          "The central bank sells all G-Secs",
          "Inflation is very high"
        ],
        "a": 1,
        "e": "At the zero lower bound, extra liquidity does not lift spending, so fiscal policy becomes more important."
      },
      {
        "t": "Fiscal",
        "q": "\"Effective capital expenditure\" in the Union Budget means:",
        "o": [
          "Capex net of disinvestment",
          "Capex plus grants-in-aid for creation of capital assets",
          "Capex of PSUs only",
          "Capex minus interest payments"
        ],
        "a": 1,
        "e": "It counts transfers to states and others that create assets. For FY27 BE it is about 4.4% of GDP."
      },
      {
        "t": "Basel III",
        "q": "The Basel III \"output floor\" limits capital savings from internal models to RWAs of at least:",
        "o": [
          "50% of standardised RWAs",
          "62.5% of standardised RWAs",
          "72.5% of standardised RWAs",
          "100% of standardised RWAs"
        ],
        "a": 2,
        "e": "Model-based RWAs cannot fall below 72.5% of RWAs calculated under the standardised approaches."
      },
      {
        "t": "Basel III",
        "q": "The Point of Non-Viability (PONV) trigger for AT1/Tier 2 write-down or conversion is decided by:",
        "o": [
          "The bank’s Board",
          "The instrument holders",
          "The regulator (RBI)",
          "Credit rating agencies"
        ],
        "a": 2,
        "e": "RBI decides when a bank would be non-viable without write-off or public capital. This came into focus after the Yes Bank AT1 write-off."
      },
      {
        "t": "Governance",
        "q": "The bank’s Risk Appetite Framework is approved by:",
        "o": [
          "Chief Risk Officer",
          "Board of Directors",
          "Internal auditors",
          "Branch heads"
        ],
        "a": 1,
        "e": "The Board owns the risk appetite. Senior management puts it into practice through limits and monitoring."
      },
      {
        "t": "Governance",
        "q": "In the \"Three Lines of Defence\" model, the third line is:",
        "o": [
          "Business units",
          "Risk management and compliance",
          "Internal audit",
          "Statutory auditors"
        ],
        "a": 2,
        "e": "1st: business owns risk. 2nd: risk and compliance oversee it. 3rd: internal audit gives independent assurance to the Board."
      },
      {
        "t": "Governance",
        "q": "For private sector banks, RBI caps the tenure of an MD&CEO or WTD (who is also a promoter or major shareholder) at:",
        "o": [
          "5 years",
          "10 years",
          "12 years",
          "15 years"
        ],
        "a": 2,
        "e": "12 years for promoter or major-shareholder MD&CEOs, 15 years for others. The upper age limit is 70."
      },
      {
        "t": "Risk",
        "q": "A \"reverse stress test\" starts by:",
        "o": [
          "Applying the worst historical scenario",
          "Defining the outcome that breaks the bank, then finding scenarios that cause it",
          "Testing only liquidity risk",
          "Reversing past provisions"
        ],
        "a": 1,
        "e": "It works backwards from failure to the scenarios that cause it, revealing hidden weak points."
      },
      {
        "t": "ALM",
        "q": "If asset duration is greater than (L/A) × liability duration, a rise in rates will:",
        "o": [
          "Raise economic value of equity",
          "Reduce economic value of equity",
          "Not affect equity",
          "Only affect NII"
        ],
        "a": 1,
        "e": "A positive duration gap means assets lose more value than liabilities when rates rise, so EVE falls."
      },
      {
        "t": "Digital",
        "q": "The retail CBDC (e₹-R) is:",
        "o": [
          "A deposit liability of commercial banks",
          "A direct liability of RBI and legal tender",
          "A crypto token regulated by SEBI",
          "A UPI wallet balance"
        ],
        "a": 1,
        "e": "The e₹ is digital currency issued by RBI. Banks distribute it but it does not sit on their balance sheets as a deposit."
      },
      {
        "t": "Management",
        "q": "In Herzberg’s two-factor theory, salary and job security are:",
        "o": [
          "Motivators",
          "Hygiene factors",
          "Self-actualisation needs",
          "Theory Y assumptions"
        ],
        "a": 1,
        "e": "Hygiene factors prevent dissatisfaction but do not motivate. Recognition, achievement and responsibility are motivators."
      },
      {
        "t": "Management",
        "q": "The four perspectives of the Balanced Scorecard are:",
        "o": [
          "Profit, Risk, Growth, Liquidity",
          "Financial, Customer, Internal Process, Learning & Growth",
          "Strengths, Weaknesses, Opportunities, Threats",
          "Plan, Do, Check, Act"
        ],
        "a": 1,
        "e": "Kaplan and Norton’s framework links strategy to measures. Banks use it in KRAs for senior executives."
      },
      {
        "t": "Management",
        "q": "Under McGregor’s Theory Y, managers assume employees:",
        "o": [
          "Dislike work and need control",
          "Can be self-directed and seek responsibility",
          "Are motivated only by money",
          "Need close supervision"
        ],
        "a": 1,
        "e": "Theory Y supports delegation and empowerment. Theory X assumes people need control."
      },
      {
        "t": "Economics",
        "q": "A widening gap between nominal and real GDP growth alongside rising CPI suggests the policy priority should be:",
        "o": [
          "Aggressive rate cuts",
          "Anchoring inflation expectations",
          "Raising CRR to 10%",
          "Ending fiscal consolidation"
        ],
        "a": 1,
        "e": "This matches the MPC’s December 2026 reasoning: act decisively to keep inflation expectations anchored while growth is strong."
      },
      {
        "t": "Regulation",
        "q": "Directions to a bank in public or depositor interest are issued by RBI under:",
        "o": [
          "Section 22, BR Act",
          "Section 35A, BR Act",
          "Section 42, RBI Act",
          "Section 45ZB, RBI Act"
        ],
        "a": 1,
        "e": "Section 35A empowers RBI to issue binding directions. Section 22 covers licensing."
      },
      {
        "t": "Budget 2026-27",
        "q": "The Union Budget 2026-27 shifted the main medium-term fiscal anchor from the annual fiscal deficit to:",
        "o": [
          "Revenue deficit",
          "Central government debt-to-GDP ratio",
          "Tax-to-GDP ratio",
          "Primary deficit"
        ],
        "a": 1,
        "e": "The target is debt-to-GDP of 50 ± 1% by 2030-31. The FY27 fiscal deficit target of 4.3% follows from that path."
      },
      {
        "t": "Budget 2026-27",
        "q": "The Budget 2026-27 assumed nominal GDP growth for FY27 of about:",
        "o": [
          "8%",
          "10%",
          "12%",
          "14%"
        ],
        "a": 1,
        "e": "The Budget assumed about 10% nominal growth. Q2 FY27 actually came in at 12.5% nominal, which flatters tax-to-GDP and debt ratios."
      },
      {
        "t": "Fiscal Federalism",
        "q": "The 16th Finance Commission’s proposed \"grand bargain\" is that:",
        "o": [
          "States get 50% of the divisible pool",
          "Cesses and surcharges are folded into regular taxes, and states accept a smaller share of a larger pool",
          "GST compensation is extended to 2031",
          "The Centre stops all centrally sponsored schemes"
        ],
        "a": 1,
        "e": "Cesses and surcharges sit outside the divisible pool, which erodes states’ effective share. Pending this bargain, the 16th FC kept vertical devolution at 41%."
      },
      {
        "t": "Economy",
        "q": "The new CPI series (base 2024=100) gives food and beverages a lower weight than the 2012 series. For the MPC this means headline CPI is:",
        "o": [
          "More sensitive to vegetable price shocks",
          "Less dominated by food price swings, so closer to the underlying trend",
          "No longer used for targeting",
          "Calculated only for urban areas"
        ],
        "a": 1,
        "e": "Weights now come from HCES 2023-24, with food and beverages at 36.75. Food shocks still matter, but carry less weight in headline inflation."
      },
      {
        "t": "Fiscal",
        "q": "States now account for roughly what share of general government capital expenditure?",
        "o": [
          "About one-quarter",
          "About one-third",
          "About two-thirds",
          "Over 90%"
        ],
        "a": 2,
        "e": "States do nearly two-thirds of general government capex. That is why the Budget’s capex loans to states and Finance Commission grants matter for growth."
      }
    ],
    "group": "promotion"
  },
  {
    "id": "budget",
    "name": "Budget & Economy 2026-27",
    "sub": "All levels · Union Budget, 16th Finance Commission, GDP, CPI, tax reforms",
    "qs": [
      {
        "t": "Budget 2026-27",
        "q": "The fiscal deficit target for FY27 (BE) is:",
        "o": [
          "4.0% of GDP",
          "4.3% of GDP",
          "4.4% of GDP",
          "4.9% of GDP"
        ],
        "a": 1,
        "e": "4.3% of GDP for FY27, down from 4.4% in FY26 RE."
      },
      {
        "t": "Budget 2026-27",
        "q": "The fiscal deficit for FY26 in the Revised Estimates was:",
        "o": [
          "4.3%",
          "4.4%",
          "4.8%",
          "5.1%"
        ],
        "a": 1,
        "e": "FY26 RE kept the deficit at the budgeted 4.4% of GDP. FY25 actuals were 4.8%."
      },
      {
        "t": "Budget 2026-27",
        "q": "Central government capital expenditure for FY27 (BE) is:",
        "o": [
          "₹10.9 lakh crore",
          "₹11.2 lakh crore",
          "₹12.2 lakh crore",
          "₹14.0 lakh crore"
        ],
        "a": 2,
        "e": "₹12.2 lakh crore, about 11.5% above FY26 RE of ₹10.9 lakh crore."
      },
      {
        "t": "Budget 2026-27",
        "q": "Effective capital expenditure for FY27 (BE), including grants for creation of capital assets, is about:",
        "o": [
          "₹12.2 lakh crore",
          "₹15.0 lakh crore",
          "₹17.15 lakh crore",
          "₹21.0 lakh crore"
        ],
        "a": 2,
        "e": "Effective capex is about ₹17.15 lakh crore, roughly 4.4% of GDP."
      },
      {
        "t": "Budget 2026-27",
        "q": "Total expenditure in the Union Budget 2026-27 is about:",
        "o": [
          "₹45.0 lakh crore",
          "₹50.6 lakh crore",
          "₹53.5 lakh crore",
          "₹60.0 lakh crore"
        ],
        "a": 2,
        "e": "Total expenditure is about ₹53.47 lakh crore in FY27 BE."
      },
      {
        "t": "Budget 2026-27",
        "q": "Central government debt-to-GDP is budgeted for FY27 at:",
        "o": [
          "50.0%",
          "55.6%",
          "56.1%",
          "60.0%"
        ],
        "a": 1,
        "e": "55.6% in FY27 BE, down from 56.1% in FY26."
      },
      {
        "t": "Budget 2026-27",
        "q": "The government’s medium-term target for central debt-to-GDP is:",
        "o": [
          "40% by 2030",
          "50 ± 1% by 2030-31",
          "55% by 2028",
          "60% by 2035"
        ],
        "a": 1,
        "e": "50 ± 1% by 2030-31 is the debt anchor in the fiscal roadmap."
      },
      {
        "t": "Budget 2026-27",
        "q": "Centre’s net tax revenue for FY27 (BE) is about:",
        "o": [
          "₹24.5 lakh crore",
          "₹26.7 lakh crore",
          "₹28.7 lakh crore",
          "₹32.0 lakh crore"
        ],
        "a": 2,
        "e": "Net tax revenue is about ₹28.66 lakh crore in FY27 BE, against ₹26.74 lakh crore in FY26 RE."
      },
      {
        "t": "Budget 2026-27",
        "q": "The Union Budget 2026-27 was presented on:",
        "o": [
          "31 January 2026",
          "1 February 2026, a Sunday",
          "1 February 2026, a Monday",
          "23 July 2026"
        ],
        "a": 1,
        "e": "It was presented on Sunday, 1 February 2026, along with the 16th Finance Commission report."
      },
      {
        "t": "Fiscal Federalism",
        "q": "The 16th Finance Commission was chaired by:",
        "o": [
          "N.K. Singh",
          "Y.V. Reddy",
          "Arvind Panagariya",
          "Raghuram Rajan"
        ],
        "a": 2,
        "e": "Dr Arvind Panagariya. N.K. Singh chaired the 15th FC and Y.V. Reddy the 14th."
      },
      {
        "t": "Fiscal Federalism",
        "q": "States’ share in the divisible pool of central taxes under the 16th Finance Commission is:",
        "o": [
          "32%",
          "41%",
          "42%",
          "50%"
        ],
        "a": 1,
        "e": "41%, unchanged from the 15th FC. The government accepted it. States had sought about 50%."
      },
      {
        "t": "Fiscal Federalism",
        "q": "The divisible pool of central taxes excludes:",
        "o": [
          "Corporation tax",
          "Personal income tax",
          "Cesses, surcharges and cost of collection",
          "Central GST"
        ],
        "a": 2,
        "e": "Cesses and surcharges go only to the Centre, which is why states watch their growing share of gross tax revenue."
      },
      {
        "t": "Fiscal Federalism",
        "q": "The Finance Commission is constituted under which Article of the Constitution?",
        "o": [
          "Article 112",
          "Article 266",
          "Article 280",
          "Article 356"
        ],
        "a": 2,
        "e": "Article 280. Article 112 is the Annual Financial Statement (Budget) and Article 266 is the Consolidated Fund."
      },
      {
        "t": "Taxation",
        "q": "The Income-tax Act, 2025 came into force on 1 April 2026. Its key concept change is:",
        "o": [
          "Abolition of TDS",
          "A single \"tax year\" replacing previous year and assessment year",
          "A flat 15% tax rate",
          "Merging GST with income tax"
        ],
        "a": 1,
        "e": "It replaced the Income-tax Act, 1961. \"Tax year\" means the 12-month period beginning 1 April."
      },
      {
        "t": "Taxation",
        "q": "After GST rationalisation in September 2025, the two main GST slabs are:",
        "o": [
          "5% and 12%",
          "5% and 18%",
          "12% and 28%",
          "18% and 28%"
        ],
        "a": 1,
        "e": "Most goods and services fall under 5% or 18%, with a separate 40% rate for a small set of luxury and sin goods."
      },
      {
        "t": "Economy",
        "q": "The new Consumer Price Index series released in February 2026 has base year:",
        "o": [
          "2012=100",
          "2020=100",
          "2022-23=100",
          "2024=100"
        ],
        "a": 3,
        "e": "CPI moved from base 2012 to 2024=100, using weights from the Household Consumption Expenditure Survey 2023-24."
      },
      {
        "t": "Economy",
        "q": "The new GDP series uses base year:",
        "o": [
          "2011-12",
          "2017-18",
          "2022-23",
          "2024-25"
        ],
        "a": 2,
        "e": "GDP has been rebased to 2022-23. Q2 FY27 growth of 7.9% is on this new series."
      },
      {
        "t": "Economy",
        "q": "In Q2 FY27, real Gross Fixed Capital Formation (investment) grew by about:",
        "o": [
          "5.2%",
          "7.1%",
          "10.4%",
          "15.3%"
        ],
        "a": 2,
        "e": "Investment grew 10.4% and private consumption 7.1%. Exports grew 15.3% and imports only 1.6%."
      },
      {
        "t": "Economy",
        "q": "In Q2 FY27, which sector’s GVA grew faster?",
        "o": [
          "Agriculture",
          "Mining",
          "Construction (9.8%)",
          "Public administration"
        ],
        "a": 2,
        "e": "Construction grew 9.8% and manufacturing 9.3%. Agriculture and mining were weak because of the monsoon."
      },
      {
        "t": "Fiscal",
        "q": "Primary deficit is:",
        "o": [
          "Revenue expenditure minus revenue receipts",
          "Fiscal deficit minus interest payments",
          "Total expenditure minus tax revenue",
          "Capital expenditure minus borrowings"
        ],
        "a": 1,
        "e": "It shows the deficit excluding the cost of past borrowing. It is a key indicator of whether debt can be brought down."
      }
    ],
    "group": "promotion"
  },
  {
    "id": "law1",
    "name": "Banking Regulation Act, 1949",
    "sub": "Key sections: licensing, SLR, reserves, directions, nomination",
    "qs": [
      {
        "t": "BR Act",
        "q": "The Banking Regulation Act came into force on:",
        "o": [
          "1 April 1935",
          "16 March 1949",
          "19 July 1969",
          "1 March 1966"
        ],
        "a": 1,
        "e": "16 March 1949, as the Banking Companies Act. It was renamed the Banking Regulation Act from 1 March 1966."
      },
      {
        "t": "BR Act",
        "q": "\"Banking\" (accepting deposits from the public for lending or investment, repayable on demand or otherwise and withdrawable by cheque, draft or order) is defined in:",
        "o": [
          "Section 5(b)",
          "Section 5(c)",
          "Section 6",
          "Section 22"
        ],
        "a": 0,
        "e": "Section 5(b). Section 5(c) defines \"banking company\"."
      },
      {
        "t": "BR Act",
        "q": "The forms of business a banking company may carry on are listed in:",
        "o": [
          "Section 5",
          "Section 6",
          "Section 8",
          "Section 49A"
        ],
        "a": 1,
        "e": "Section 6 lists permitted businesses. Section 8 prohibits trading."
      },
      {
        "t": "BR Act",
        "q": "Section 7 of the BR Act deals with:",
        "o": [
          "Minimum capital",
          "Use of the words \"bank\", \"banker\" or \"banking\"",
          "Reserve fund",
          "Licensing"
        ],
        "a": 1,
        "e": "Only banking companies may use these words in their names."
      },
      {
        "t": "BR Act",
        "q": "Section 8 of the BR Act prohibits banks from:",
        "o": [
          "Lending to directors",
          "Directly or indirectly trading in goods (except as allowed under Section 6)",
          "Opening branches abroad",
          "Paying dividends"
        ],
        "a": 1,
        "e": "Banks cannot buy, sell or barter goods except in realising security."
      },
      {
        "t": "BR Act",
        "q": "Under Section 9, immovable property acquired by a bank in satisfaction of claims must be disposed of within:",
        "o": [
          "3 years",
          "5 years",
          "7 years (RBI may extend by 5 more)",
          "10 years"
        ],
        "a": 2,
        "e": "Seven years, which RBI may extend by up to five years."
      },
      {
        "t": "BR Act",
        "q": "The RBI can cap a shareholder’s voting rights in a private bank under Section 12; the current ceiling it has notified is:",
        "o": [
          "10%",
          "15%",
          "26%",
          "49%"
        ],
        "a": 2,
        "e": "26%."
      },
      {
        "t": "BR Act",
        "q": "Section 15 of the BR Act deals with:",
        "o": [
          "CRR",
          "Restrictions on payment of dividend",
          "Inspection",
          "Licensing"
        ],
        "a": 1,
        "e": "No dividend until capitalised expenses (preliminary expenses, losses etc.) are written off."
      },
      {
        "t": "BR Act",
        "q": "Under Section 17, before declaring dividend a bank must transfer to its reserve fund at least:",
        "o": [
          "10% of profit",
          "20% of profit",
          "25% of profit",
          "50% of profit"
        ],
        "a": 1,
        "e": "The Act requires at least 20%. RBI has prescribed 25% for scheduled commercial banks."
      },
      {
        "t": "BR Act",
        "q": "Under Section 19(2), a bank cannot hold shares in a company exceeding the lower of 30% of that company’s paid-up capital or:",
        "o": [
          "10% of its own paid-up capital and reserves",
          "20% of its own paid-up capital and reserves",
          "30% of its own paid-up capital and reserves",
          "5% of its deposits"
        ],
        "a": 2,
        "e": "30% of the company’s paid-up capital or 30% of the bank’s own paid-up capital and reserves, whichever is less."
      },
      {
        "t": "BR Act",
        "q": "Restrictions on loans and advances to a bank’s own directors are in:",
        "o": [
          "Section 20",
          "Section 21",
          "Section 23",
          "Section 35"
        ],
        "a": 0,
        "e": "Section 20. Section 21 gives RBI power to control advances in general."
      },
      {
        "t": "BR Act",
        "q": "A company needs a licence from RBI to carry on banking business under:",
        "o": [
          "Section 11",
          "Section 22",
          "Section 23",
          "Section 26"
        ],
        "a": 1,
        "e": "Section 22. Section 23 covers opening of branches."
      },
      {
        "t": "BR Act",
        "q": "Under Section 24, the maximum SLR RBI can prescribe is:",
        "o": [
          "25%",
          "30%",
          "40%",
          "50%"
        ],
        "a": 2,
        "e": "40% of NDTL. The 2007 amendment removed the 25% floor."
      },
      {
        "t": "BR Act",
        "q": "Deposits not claimed for 10 years are transferred to the Depositor Education and Awareness (DEA) Fund under:",
        "o": [
          "Section 26",
          "Section 26A",
          "Section 45ZA",
          "Section 35A"
        ],
        "a": 1,
        "e": "Section 26A, added in 2013. Section 26 requires annual returns of unclaimed deposits."
      },
      {
        "t": "BR Act",
        "q": "Bank balance sheets and profit and loss accounts are prepared in forms set out in which Schedule of the BR Act?",
        "o": [
          "First",
          "Second",
          "Third",
          "Fifth"
        ],
        "a": 2,
        "e": "The Third Schedule, under Section 29."
      },
      {
        "t": "BR Act",
        "q": "RBI’s power to inspect any banking company is under:",
        "o": [
          "Section 30",
          "Section 35",
          "Section 36",
          "Section 47A"
        ],
        "a": 1,
        "e": "Section 35. Section 30 covers audit."
      },
      {
        "t": "BR Act",
        "q": "RBI’s power to issue binding directions to banks in public or depositor interest is under:",
        "o": [
          "Section 21",
          "Section 35A",
          "Section 36AA",
          "Section 45"
        ],
        "a": 1,
        "e": "Section 35A."
      },
      {
        "t": "BR Act",
        "q": "Section 35AA (2017) allows the Central Government to authorise RBI to:",
        "o": [
          "Merge banks",
          "Direct banks to start insolvency proceedings under IBC for a default",
          "Fix interest rates",
          "Approve CEOs"
        ],
        "a": 1,
        "e": "RBI can direct banks to file IBC cases against specific defaulters."
      },
      {
        "t": "BR Act",
        "q": "RBI can supersede the board of a private bank for up to 12 months under:",
        "o": [
          "Section 36AA",
          "Section 36ACA",
          "Section 45",
          "Section 35B"
        ],
        "a": 1,
        "e": "Section 36ACA, and appoint an administrator. Section 36AA covers removal of managerial persons."
      },
      {
        "t": "BR Act",
        "q": "Under Section 45, RBI may apply to the Central Government for a moratorium on a bank, for a maximum of:",
        "o": [
          "3 months",
          "6 months",
          "12 months",
          "24 months"
        ],
        "a": 1,
        "e": "Up to 6 months, during which a scheme of reconstruction or amalgamation can be prepared."
      },
      {
        "t": "BR Act",
        "q": "Nomination for deposits, safe custody articles and locker contents is governed by:",
        "o": [
          "Section 45ZA to 45ZF",
          "Section 26A",
          "Section 49A",
          "Section 56"
        ],
        "a": 0,
        "e": "Sections 45ZA–45ZF. Since the 2025 amendment, up to four nominees are allowed."
      },
      {
        "t": "BR Act",
        "q": "Section 49A of the BR Act bars any entity other than a bank or specified institutions from:",
        "o": [
          "Lending money",
          "Accepting deposits withdrawable by cheque",
          "Issuing credit cards",
          "Buying gold"
        ],
        "a": 1,
        "e": "Only banks (and specified entities) may accept cheque-withdrawable deposits."
      },
      {
        "t": "BR Act",
        "q": "The BR Act applies to cooperative banks with modifications set out in:",
        "o": [
          "Section 51",
          "Section 56",
          "Section 22",
          "Section 5"
        ],
        "a": 1,
        "e": "Section 56. Section 51 applies certain provisions to SBI and nationalised banks."
      },
      {
        "t": "BR Act",
        "q": "The Banking Laws (Amendment) Act, 2025 raised the \"substantial interest\" threshold for shareholding from ₹5 lakh to:",
        "o": [
          "₹50 lakh",
          "₹1 crore",
          "₹2 crore",
          "₹5 crore"
        ],
        "a": 2,
        "e": "₹2 crore, the first revision since 1968."
      },
      {
        "t": "BR Act",
        "q": "A scheduled bank is one included in the Second Schedule of:",
        "o": [
          "BR Act, 1949",
          "RBI Act, 1934",
          "Banking Companies (Acquisition) Act, 1970",
          "SBI Act, 1955"
        ],
        "a": 1,
        "e": "Inclusion is under Section 42(6) of the RBI Act."
      }
    ],
    "group": "laws"
  },
  {
    "id": "law2",
    "name": "RBI Act & banking institutions",
    "sub": "RBI Act, DICGC, MPC, nationalisation, NABARD, RRBs",
    "qs": [
      {
        "t": "RBI Act",
        "q": "The Central Government can give directions to RBI, after consulting the Governor, under:",
        "o": [
          "Section 7",
          "Section 17",
          "Section 22",
          "Section 45"
        ],
        "a": 0,
        "e": "Section 7 of the RBI Act. The RBI Central Board otherwise manages RBI’s affairs."
      },
      {
        "t": "RBI Act",
        "q": "The maximum number of Deputy Governors of RBI under the RBI Act is:",
        "o": [
          "2",
          "3",
          "4",
          "5"
        ],
        "a": 2,
        "e": "Up to four Deputy Governors (Section 8)."
      },
      {
        "t": "RBI Act",
        "q": "The business RBI may transact, such as accepting deposits and buying and selling securities, is listed in:",
        "o": [
          "Section 17",
          "Section 18",
          "Section 21",
          "Section 42"
        ],
        "a": 0,
        "e": "Section 17."
      },
      {
        "t": "RBI Act",
        "q": "RBI acts as banker to the Central Government under Section 21, and to State Governments under:",
        "o": [
          "Section 20",
          "Section 21A (by agreement)",
          "Section 22",
          "Section 24"
        ],
        "a": 1,
        "e": "Section 21A, by agreement with each state."
      },
      {
        "t": "RBI Act",
        "q": "RBI’s sole right to issue bank notes is under:",
        "o": [
          "Section 22",
          "Section 24",
          "Section 26",
          "Section 31"
        ],
        "a": 0,
        "e": "Section 22."
      },
      {
        "t": "RBI Act",
        "q": "Under Section 24, the highest denomination bank note RBI may issue is:",
        "o": [
          "₹2,000",
          "₹5,000",
          "₹10,000",
          "No limit"
        ],
        "a": 2,
        "e": "₹10,000. Higher denominations need an amendment."
      },
      {
        "t": "RBI Act",
        "q": "The Central Government can declare notes of a denomination as no longer legal tender, on the RBI Board’s recommendation, under:",
        "o": [
          "Section 24(2)",
          "Section 26(2)",
          "Section 31",
          "Section 42"
        ],
        "a": 1,
        "e": "Section 26(2), used in the 2016 demonetisation."
      },
      {
        "t": "RBI Act",
        "q": "Under Section 31, only RBI and the Central Government may issue:",
        "o": [
          "Cheques",
          "Bills of exchange or promissory notes payable to bearer on demand",
          "Demand drafts",
          "Treasury bills"
        ],
        "a": 1,
        "e": "Nobody else may issue bearer instruments payable on demand."
      },
      {
        "t": "RBI Act",
        "q": "Coins in India are issued by:",
        "o": [
          "RBI",
          "Government of India",
          "SPMCIL",
          "State governments"
        ],
        "a": 1,
        "e": "The Government issues coins under the Coinage Act, 2011. RBI only distributes them."
      },
      {
        "t": "RBI Act",
        "q": "A one-rupee note is signed by:",
        "o": [
          "RBI Governor",
          "Finance Secretary",
          "Finance Minister",
          "Deputy Governor"
        ],
        "a": 1,
        "e": "The ₹1 note is a Government of India note, so it carries the Finance Secretary’s signature."
      },
      {
        "t": "RBI Act",
        "q": "Non-banking financial companies must register with RBI under:",
        "o": [
          "Section 45-IA",
          "Section 45-IC",
          "Section 45ZB",
          "Section 42"
        ],
        "a": 0,
        "e": "Section 45-IA."
      },
      {
        "t": "RBI Act",
        "q": "Under Section 45-IC, an NBFC must transfer to a reserve fund at least:",
        "o": [
          "10% of net profit",
          "20% of net profit",
          "25% of net profit",
          "50% of net profit"
        ],
        "a": 1,
        "e": "20% of net profit every year, before declaring dividend."
      },
      {
        "t": "RBI Act",
        "q": "Under Section 45ZI, the Monetary Policy Committee must meet at least:",
        "o": [
          "Twice a year",
          "Four times a year",
          "Six times a year",
          "Monthly"
        ],
        "a": 1,
        "e": "At least four times a year. In practice it meets six times."
      },
      {
        "t": "RBI Act",
        "q": "MPC meeting minutes are published under Section 45ZL on:",
        "o": [
          "The 7th day after the meeting",
          "The 14th day after the meeting",
          "The 30th day",
          "Same day"
        ],
        "a": 1,
        "e": "The 14th day after the meeting."
      },
      {
        "t": "RBI Act",
        "q": "RBI transfers its surplus profit to the Central Government under:",
        "o": [
          "Section 17",
          "Section 42",
          "Section 47",
          "Section 58"
        ],
        "a": 2,
        "e": "Section 47."
      },
      {
        "t": "Deposit Insurance",
        "q": "DICGC is:",
        "o": [
          "A government department",
          "A wholly owned subsidiary of RBI",
          "A company under SEBI",
          "Part of NABARD"
        ],
        "a": 1,
        "e": "DICGC was set up under the DICGC Act, 1961, and is wholly owned by RBI."
      },
      {
        "t": "Deposit Insurance",
        "q": "The DICGC insurance premium is paid by:",
        "o": [
          "Depositors",
          "Banks",
          "Government",
          "RBI"
        ],
        "a": 1,
        "e": "Banks pay it. It cannot be passed on to depositors."
      },
      {
        "t": "Deposit Insurance",
        "q": "The 2021 amendment to the DICGC Act requires interim payment to depositors of a bank under restriction within:",
        "o": [
          "30 days",
          "45 days",
          "90 days",
          "180 days"
        ],
        "a": 2,
        "e": "Within 90 days of the moratorium."
      },
      {
        "t": "Payments",
        "q": "The Payment and Settlement Systems Act was enacted in:",
        "o": [
          "2002",
          "2005",
          "2007",
          "2010"
        ],
        "a": 2,
        "e": "2007. RBI regulates through the Board for Regulation and Supervision of Payment and Settlement Systems (BPSS)."
      },
      {
        "t": "Banking History",
        "q": "The first nationalisation of 14 banks took place on:",
        "o": [
          "1 July 1955",
          "19 July 1969",
          "15 April 1980",
          "1 January 1949"
        ],
        "a": 1,
        "e": "19 July 1969, by ordinance, later the Banking Companies (Acquisition and Transfer of Undertakings) Act, 1970. Six more followed on 15 April 1980."
      },
      {
        "t": "Banking History",
        "q": "State Bank of India was formed on 1 July 1955 by taking over:",
        "o": [
          "Allahabad Bank",
          "Imperial Bank of India",
          "Punjab National Bank",
          "Bank of Bengal only"
        ],
        "a": 1,
        "e": "Imperial Bank of India, under the SBI Act, 1955."
      },
      {
        "t": "RRBs",
        "q": "The shareholding pattern of a Regional Rural Bank is:",
        "o": [
          "Centre 50%, sponsor bank 35%, state 15%",
          "Centre 35%, sponsor 50%, state 15%",
          "Centre 51%, sponsor 49%",
          "Equal thirds"
        ],
        "a": 0,
        "e": "Centre 50%, sponsor bank 35% and state government 15%, under the RRB Act, 1976."
      },
      {
        "t": "DFIs",
        "q": "NABARD was established on:",
        "o": [
          "1 July 1955",
          "12 July 1982",
          "2 April 1990",
          "1 January 1982"
        ],
        "a": 1,
        "e": "12 July 1982, under the NABARD Act, 1981. SIDBI followed on 2 April 1990."
      },
      {
        "t": "Credit Information",
        "q": "Credit Information Companies are registered with RBI under the:",
        "o": [
          "BR Act, 1949",
          "Credit Information Companies (Regulation) Act, 2005",
          "SARFAESI Act, 2002",
          "Companies Act, 2013"
        ],
        "a": 1,
        "e": "CICRA 2005. India has four CICs: TransUnion CIBIL, Equifax, Experian and CRIF High Mark."
      },
      {
        "t": "FEMA",
        "q": "FEMA, 1999 replaced:",
        "o": [
          "FERA, 1973",
          "Banking Companies Act",
          "Exchange Control Act, 1947",
          "PMLA"
        ],
        "a": 0,
        "e": "FERA 1973. FEMA made forex contraventions civil rather than criminal."
      }
    ],
    "group": "laws"
  },
  {
    "id": "law3",
    "name": "NI Act & banker–customer",
    "sub": "Cheques, crossing, Section 138, lien, set-off, garnishee",
    "qs": [
      {
        "t": "NI Act",
        "q": "Under Section 13 of the NI Act, negotiable instruments are:",
        "o": [
          "Promissory note, bill of exchange, cheque",
          "Cheque, draft, deposit receipt",
          "Bill, hundi, share certificate",
          "Cheque, bond, warrant"
        ],
        "a": 0,
        "e": "Section 13 names these three. Other instruments can be negotiable by custom."
      },
      {
        "t": "NI Act",
        "q": "A promissory note is defined in:",
        "o": [
          "Section 4",
          "Section 5",
          "Section 6",
          "Section 13"
        ],
        "a": 0,
        "e": "Section 4. Section 5 defines a bill of exchange and Section 6 a cheque."
      },
      {
        "t": "NI Act",
        "q": "Under Section 6, a \"cheque\" includes:",
        "o": [
          "Only paper cheques",
          "Electronic image of a truncated cheque and a cheque in electronic form",
          "Demand drafts only",
          "Pay orders only"
        ],
        "a": 1,
        "e": "Since 2002 the definition covers truncated images and electronic cheques."
      },
      {
        "t": "NI Act",
        "q": "The three parties to a bill of exchange are:",
        "o": [
          "Drawer, drawee, payee",
          "Banker, customer, payee",
          "Maker, holder, endorser",
          "Creditor, debtor, surety"
        ],
        "a": 0,
        "e": "The drawer orders the drawee to pay the payee."
      },
      {
        "t": "NI Act",
        "q": "Days of grace allowed on a time bill or note payable otherwise than on demand are:",
        "o": [
          "None",
          "1 day",
          "3 days",
          "7 days"
        ],
        "a": 2,
        "e": "Three days (Section 22). None for demand instruments."
      },
      {
        "t": "NI Act",
        "q": "If an instrument matures on a public holiday, it is payable on:",
        "o": [
          "The next business day",
          "The preceding business day",
          "The same day",
          "Any day within 3 days"
        ],
        "a": 1,
        "e": "The preceding business day (Section 25)."
      },
      {
        "t": "NI Act",
        "q": "Protection to a paying banker for paying an order cheque in due course despite a forged endorsement is under:",
        "o": [
          "Section 85",
          "Section 89",
          "Section 123",
          "Section 131"
        ],
        "a": 0,
        "e": "Section 85(1). Section 85A covers drafts drawn by one branch on another."
      },
      {
        "t": "NI Act",
        "q": "Protection to a collecting banker who receives payment in good faith and without negligence is under:",
        "o": [
          "Section 85",
          "Section 126",
          "Section 131",
          "Section 138"
        ],
        "a": 2,
        "e": "Section 131."
      },
      {
        "t": "NI Act",
        "q": "A general crossing consists of:",
        "o": [
          "A bank’s name between two lines",
          "Two parallel transverse lines, with or without \"& Co.\"",
          "\"Account payee\" written on the face",
          "The drawer’s signature twice"
        ],
        "a": 1,
        "e": "Section 123. Adding a bank’s name makes it a special crossing (Section 124)."
      },
      {
        "t": "NI Act",
        "q": "\"Account payee\" crossing is:",
        "o": [
          "Defined in Section 123",
          "Not defined in the NI Act, recognised by banking practice and courts",
          "Defined in RBI Act",
          "Defined in Section 6"
        ],
        "a": 1,
        "e": "It developed through practice. Banks must credit only the named payee’s account."
      },
      {
        "t": "NI Act",
        "q": "A cheque crossed \"Not negotiable\" (Section 130):",
        "o": [
          "Cannot be transferred",
          "Can be transferred, but the transferee gets no better title than the transferor",
          "Can only be paid in cash",
          "Is void"
        ],
        "a": 1,
        "e": "It stays transferable, but title is no better than the transferor’s."
      },
      {
        "t": "NI Act",
        "q": "A material alteration of a negotiable instrument without consent makes it void against parties prior to the alteration under:",
        "o": [
          "Section 87",
          "Section 89",
          "Section 98",
          "Section 118"
        ],
        "a": 0,
        "e": "Section 87."
      },
      {
        "t": "Section 138",
        "q": "For a cheque bounce case, the payee must send a demand notice to the drawer within how long of being told of dishonour?",
        "o": [
          "15 days",
          "30 days",
          "45 days",
          "3 months"
        ],
        "a": 1,
        "e": "30 days. The drawer then has 15 days to pay, and the complaint must be filed within a month after that."
      },
      {
        "t": "Section 138",
        "q": "The maximum punishment under Section 138 is imprisonment up to ___ or fine up to ___:",
        "o": [
          "1 year; the cheque amount",
          "2 years; twice the cheque amount",
          "3 years; three times the amount",
          "7 years; unlimited"
        ],
        "a": 1,
        "e": "Up to 2 years, or a fine of up to twice the cheque amount, or both."
      },
      {
        "t": "Section 138",
        "q": "Under Section 143A (2018), the court may order the drawer to pay interim compensation of up to:",
        "o": [
          "10% of the cheque amount",
          "20% of the cheque amount",
          "50%",
          "100%"
        ],
        "a": 1,
        "e": "Up to 20%, payable within 60 days."
      },
      {
        "t": "NI Act",
        "q": "Noting and protest of a dishonoured bill are done by:",
        "o": [
          "The bank manager",
          "A Notary Public",
          "A magistrate",
          "The payee"
        ],
        "a": 1,
        "e": "A Notary Public (Sections 99 and 100)."
      },
      {
        "t": "NI Act",
        "q": "A minor may draw, endorse or negotiate an instrument but:",
        "o": [
          "Becomes fully liable",
          "Is not liable, though other parties are bound",
          "Makes it void for everyone",
          "Needs a court order"
        ],
        "a": 1,
        "e": "Section 26. The minor is not liable, but the instrument binds all other parties."
      },
      {
        "t": "Banker-Customer",
        "q": "The relationship between a banker and a customer for a savings deposit is mainly:",
        "o": [
          "Trustee and beneficiary",
          "Debtor and creditor",
          "Agent and principal",
          "Bailee and bailor"
        ],
        "a": 1,
        "e": "The bank owes the depositor money. For safe custody it becomes a bailee."
      },
      {
        "t": "Banker-Customer",
        "q": "The banker’s general lien is recognised under which section of the Indian Contract Act?",
        "o": [
          "Section 126",
          "Section 148",
          "Section 171",
          "Section 176"
        ],
        "a": 2,
        "e": "Section 171. Courts treat it as an implied pledge."
      },
      {
        "t": "Banker-Customer",
        "q": "A banker cannot exercise lien over:",
        "o": [
          "A fixed deposit of the borrower",
          "Articles kept in safe custody for a specific purpose or in a locker",
          "Cheques sent for collection",
          "Dividend warrants"
        ],
        "a": 1,
        "e": "Items held for a specific purpose, such as safe custody, are excluded."
      },
      {
        "t": "Banker-Customer",
        "q": "A garnishee order on a customer’s account is issued under:",
        "o": [
          "Order XXI Rule 46 of the CPC",
          "Section 138 NI Act",
          "Section 35A BR Act",
          "SARFAESI Section 13"
        ],
        "a": 0,
        "e": "Order XXI Rule 46 CPC. It attaches the balance in the account when the order is served."
      },
      {
        "t": "Banker-Customer",
        "q": "The right of set-off lets a bank combine accounts when they are:",
        "o": [
          "In different names",
          "In the same name, same right and capacity, with sums due and certain",
          "Joint and individual",
          "Trust and personal"
        ],
        "a": 1,
        "e": "Accounts must be in the same right. A trust account cannot be set off against a personal debt."
      },
      {
        "t": "Evidence",
        "q": "Certified copies of entries in bank books are admissible as evidence under:",
        "o": [
          "Bankers’ Books Evidence Act, 1891",
          "NI Act, 1881",
          "BR Act, 1949",
          "Evidence (Bank) Act, 1950"
        ],
        "a": 0,
        "e": "Bankers’ Books Evidence Act, 1891 (Section 4)."
      },
      {
        "t": "Banker-Customer",
        "q": "A bank that wrongfully dishonours a cheque despite sufficient funds is liable to compensate the drawer under:",
        "o": [
          "Section 31 NI Act",
          "Section 85 NI Act",
          "Section 138 NI Act",
          "Section 20 BR Act"
        ],
        "a": 0,
        "e": "Section 31."
      },
      {
        "t": "Payments",
        "q": "Under the Cheque Truncation System, the physical cheque:",
        "o": [
          "Travels to the drawee branch",
          "Stays with the presenting bank; only the image and data move",
          "Goes to RBI",
          "Is returned to the drawer"
        ],
        "a": 1,
        "e": "The presenting bank keeps the paper. The image is cleared electronically."
      }
    ],
    "group": "laws"
  },
  {
    "id": "law4",
    "name": "Recovery & insolvency laws",
    "sub": "SARFAESI, DRT, IBC, Limitation Act, Lok Adalat",
    "qs": [
      {
        "t": "SARFAESI",
        "q": "Under Section 13(3A) of SARFAESI, a bank must reply to the borrower’s representation against the demand notice within:",
        "o": [
          "7 days",
          "15 days",
          "30 days",
          "60 days"
        ],
        "a": 1,
        "e": "15 days, giving reasons if it rejects the objection."
      },
      {
        "t": "SARFAESI",
        "q": "Which is NOT a measure available to a secured creditor under Section 13(4)?",
        "o": [
          "Taking possession of secured assets",
          "Taking over management of the business",
          "Arresting the borrower",
          "Asking the borrower’s debtors to pay the bank"
        ],
        "a": 2,
        "e": "Arrest is not a SARFAESI measure."
      },
      {
        "t": "SARFAESI",
        "q": "To get physical possession of secured assets, a bank can seek help from the CMM or District Magistrate under:",
        "o": [
          "Section 13(2)",
          "Section 14",
          "Section 17",
          "Section 31"
        ],
        "a": 1,
        "e": "Section 14."
      },
      {
        "t": "SARFAESI",
        "q": "A borrower aggrieved by SARFAESI action can appeal to the DRT under Section 17 within:",
        "o": [
          "15 days",
          "30 days",
          "45 days",
          "90 days"
        ],
        "a": 2,
        "e": "45 days of the measure."
      },
      {
        "t": "SARFAESI",
        "q": "For an appeal from DRT to DRAT under SARFAESI Section 18, the borrower must deposit:",
        "o": [
          "25% of debt",
          "50% of debt (DRAT can reduce to 25%)",
          "75% of debt",
          "Nothing"
        ],
        "a": 1,
        "e": "50% of the debt claimed or determined, which DRAT may reduce to not less than 25%."
      },
      {
        "t": "SARFAESI",
        "q": "SARFAESI does NOT apply to:",
        "o": [
          "A residential flat",
          "Agricultural land",
          "Plant and machinery",
          "Book debts"
        ],
        "a": 1,
        "e": "Section 31 excludes agricultural land, pledges, liens and certain small loans."
      },
      {
        "t": "SARFAESI",
        "q": "In a consortium loan, SARFAESI action needs consent of secured creditors holding at least what share of the outstanding?",
        "o": [
          "51%",
          "60%",
          "66%",
          "75%"
        ],
        "a": 1,
        "e": "60% by value (Section 13(9))."
      },
      {
        "t": "SARFAESI",
        "q": "Before selling immovable property under SARFAESI, the bank must give the borrower a notice of at least:",
        "o": [
          "15 days",
          "30 days",
          "45 days",
          "60 days"
        ],
        "a": 1,
        "e": "30 days, under the Security Interest (Enforcement) Rules."
      },
      {
        "t": "SARFAESI",
        "q": "CERSAI, the central registry of security interests, was set up under:",
        "o": [
          "RDB Act",
          "Section 20 of SARFAESI",
          "IBC",
          "Companies Act"
        ],
        "a": 1,
        "e": "Section 20. Security interests must be registered with CERSAI within 30 days of creation."
      },
      {
        "t": "ARCs",
        "q": "Asset Reconstruction Companies must register with:",
        "o": [
          "SEBI",
          "RBI",
          "IBBI",
          "Ministry of Finance"
        ],
        "a": 1,
        "e": "RBI, under Section 3 of SARFAESI. The minimum net owned fund is ₹300 crore."
      },
      {
        "t": "DRT",
        "q": "DRTs were set up under:",
        "o": [
          "RDB Act, 1993",
          "SARFAESI, 2002",
          "IBC, 2016",
          "Lok Adalat Act"
        ],
        "a": 0,
        "e": "The Recovery of Debts Due to Banks and Financial Institutions Act, 1993, now the Recovery of Debts and Bankruptcy Act."
      },
      {
        "t": "DRT",
        "q": "A DRT should try to dispose of a recovery application within:",
        "o": [
          "90 days",
          "180 days",
          "270 days",
          "1 year"
        ],
        "a": 1,
        "e": "180 days."
      },
      {
        "t": "IBC",
        "q": "Under IBC, the Adjudicating Authority for companies is ___, and for individuals and partnership firms it is ___:",
        "o": [
          "NCLT; DRT",
          "DRT; NCLT",
          "NCLAT; High Court",
          "IBBI; DRT"
        ],
        "a": 0,
        "e": "NCLT for corporate persons, DRT for individuals and firms. Personal guarantors of companies go to NCLT."
      },
      {
        "t": "IBC",
        "q": "An operational creditor must first serve a demand notice under Section 8, giving the corporate debtor how long to pay or dispute?",
        "o": [
          "7 days",
          "10 days",
          "14 days",
          "30 days"
        ],
        "a": 1,
        "e": "10 days. Only then can a Section 9 application be filed."
      },
      {
        "t": "IBC",
        "q": "The moratorium on suits and recovery after CIRP admission is under:",
        "o": [
          "Section 7",
          "Section 12",
          "Section 14",
          "Section 29A"
        ],
        "a": 2,
        "e": "Section 14."
      },
      {
        "t": "IBC",
        "q": "A CIRP application can be withdrawn after admission with approval of what share of the CoC?",
        "o": [
          "51%",
          "66%",
          "75%",
          "90%"
        ],
        "a": 3,
        "e": "90% of voting share, under Section 12A."
      },
      {
        "t": "IBC",
        "q": "Section 29A of IBC deals with:",
        "o": [
          "Liquidation waterfall",
          "Persons not eligible to be resolution applicants",
          "Moratorium",
          "Pre-packs"
        ],
        "a": 1,
        "e": "For example, wilful defaulters and promoters of accounts NPA for over a year, unless dues are cleared."
      },
      {
        "t": "IBC",
        "q": "In liquidation, which comes first in the Section 53 waterfall?",
        "o": [
          "Secured creditors",
          "Workmen’s dues",
          "Insolvency resolution and liquidation costs",
          "Government dues"
        ],
        "a": 2,
        "e": "Costs first. Then workmen’s dues (24 months) ranking equally with secured creditors who give up their security."
      },
      {
        "t": "IBC",
        "q": "The minimum default for a pre-packaged insolvency of an MSME is:",
        "o": [
          "₹1 lakh",
          "₹10 lakh",
          "₹1 crore",
          "₹5 crore"
        ],
        "a": 1,
        "e": "₹10 lakh. A pre-pack should finish within 120 days."
      },
      {
        "t": "IBC",
        "q": "The regulator of insolvency professionals is:",
        "o": [
          "RBI",
          "SEBI",
          "IBBI",
          "NCLT"
        ],
        "a": 2,
        "e": "The Insolvency and Bankruptcy Board of India."
      },
      {
        "t": "Limitation Act",
        "q": "The limitation period to file a suit for recovery of money lent is:",
        "o": [
          "1 year",
          "3 years",
          "12 years",
          "30 years"
        ],
        "a": 1,
        "e": "3 years. Enforcing a mortgage by sale gets 12 years."
      },
      {
        "t": "Limitation Act",
        "q": "A written acknowledgment of debt, signed before the limitation expires, gives a fresh limitation period under:",
        "o": [
          "Section 3",
          "Section 5",
          "Section 18",
          "Section 25"
        ],
        "a": 2,
        "e": "Section 18. Section 19 gives the same effect to part payment."
      },
      {
        "t": "Lok Adalat",
        "q": "A Lok Adalat award is:",
        "o": [
          "Appealable to the High Court",
          "A decree of a civil court, final and not appealable",
          "Advisory only",
          "Valid only if registered"
        ],
        "a": 1,
        "e": "Under the Legal Services Authorities Act, 1987 it is deemed a civil court decree."
      },
      {
        "t": "Lok Adalat",
        "q": "Banks may settle NPA cases through Lok Adalats for outstanding amounts up to:",
        "o": [
          "₹5 lakh",
          "₹10 lakh",
          "₹20 lakh",
          "₹50 lakh"
        ],
        "a": 2,
        "e": "₹20 lakh, per RBI guidelines."
      },
      {
        "t": "Recovery",
        "q": "Execution of a civil court decree for money is governed by:",
        "o": [
          "Order XXI of the CPC",
          "Section 138 NI Act",
          "IBC Section 7",
          "SARFAESI Section 14"
        ],
        "a": 0,
        "e": "Order XXI of the Code of Civil Procedure."
      }
    ],
    "group": "laws"
  },
  {
    "id": "law5",
    "name": "Contracts, securities & documentation",
    "sub": "Guarantee, pledge, mortgage, charges, partnership, LC",
    "qs": [
      {
        "t": "Contract Act",
        "q": "The essentials of a valid contract (free consent, competent parties, lawful consideration and object) are in which section?",
        "o": [
          "Section 2",
          "Section 10",
          "Section 23",
          "Section 124"
        ],
        "a": 1,
        "e": "Section 10 of the Indian Contract Act, 1872."
      },
      {
        "t": "Contract Act",
        "q": "An agreement with a minor is:",
        "o": [
          "Voidable at the minor’s option",
          "Void from the start",
          "Valid if beneficial",
          "Valid with guardian’s signature"
        ],
        "a": 1,
        "e": "Void ab initio, as held in Mohori Bibee v Dharmodas Ghose (1903)."
      },
      {
        "t": "Contract Act",
        "q": "A contract of indemnity is defined in ___ and a contract of guarantee in ___:",
        "o": [
          "Section 124; Section 126",
          "Section 126; Section 124",
          "Section 148; Section 172",
          "Section 171; Section 176"
        ],
        "a": 0,
        "e": "Indemnity has two parties. A guarantee has three: creditor, principal debtor and surety."
      },
      {
        "t": "Contract Act",
        "q": "A guarantee that covers a series of transactions is a:",
        "o": [
          "Specific guarantee",
          "Continuing guarantee (Section 129)",
          "Performance guarantee",
          "Fidelity guarantee"
        ],
        "a": 1,
        "e": "Section 129."
      },
      {
        "t": "Contract Act",
        "q": "A continuing guarantee can be revoked by the surety for future transactions by:",
        "o": [
          "Oral request only",
          "Notice to the creditor (Section 130)",
          "Court order only",
          "It cannot be revoked"
        ],
        "a": 1,
        "e": "Section 130. The surety’s death also revokes it for future transactions (Section 131), unless the contract says otherwise."
      },
      {
        "t": "Contract Act",
        "q": "A surety is discharged if the creditor and principal debtor change the contract without the surety’s consent under:",
        "o": [
          "Section 133",
          "Section 135",
          "Section 141",
          "Section 145"
        ],
        "a": 0,
        "e": "Section 133, variance in terms."
      },
      {
        "t": "Contract Act",
        "q": "If a creditor loses a security without the surety’s consent, the surety is discharged to the extent of that security under:",
        "o": [
          "Section 133",
          "Section 139",
          "Section 141",
          "Section 171"
        ],
        "a": 2,
        "e": "Section 141."
      },
      {
        "t": "Contract Act",
        "q": "Bailment is defined in:",
        "o": [
          "Section 124",
          "Section 148",
          "Section 172",
          "Section 176"
        ],
        "a": 1,
        "e": "Section 148. A pledge is a bailment of goods as security for a debt (Section 172)."
      },
      {
        "t": "Contract Act",
        "q": "A pawnee may sell pledged goods after the pawnor defaults, after giving reasonable notice, under:",
        "o": [
          "Section 171",
          "Section 172",
          "Section 176",
          "Section 180"
        ],
        "a": 2,
        "e": "Section 176."
      },
      {
        "t": "Securities",
        "q": "Hypothecation, a charge on movables without transfer of possession, is defined in:",
        "o": [
          "Indian Contract Act",
          "Transfer of Property Act",
          "SARFAESI Act, Section 2(n)",
          "Sale of Goods Act"
        ],
        "a": 2,
        "e": "SARFAESI Section 2(n). The Contract Act covers pledge but not hypothecation."
      },
      {
        "t": "Securities",
        "q": "Mortgage and its six types are defined in which section of the Transfer of Property Act, 1882?",
        "o": [
          "Section 54",
          "Section 58",
          "Section 100",
          "Section 130"
        ],
        "a": 1,
        "e": "Section 58."
      },
      {
        "t": "Securities",
        "q": "A mortgage by deposit of title deeds (equitable mortgage) is permitted only:",
        "o": [
          "Anywhere in India",
          "In towns notified by the State Government",
          "Only for agricultural land",
          "Only by companies"
        ],
        "a": 1,
        "e": "Section 58(f) allows it only in notified towns."
      },
      {
        "t": "Securities",
        "q": "In a usufructuary mortgage, the mortgagee:",
        "o": [
          "Gets possession and the rents/profits",
          "Has no possession and only a personal covenant",
          "Gets absolute ownership",
          "Holds only title deeds"
        ],
        "a": 0,
        "e": "The mortgagee takes possession and the income from the property."
      },
      {
        "t": "Securities",
        "q": "Book debts are assigned to a bank as an actionable claim under:",
        "o": [
          "Section 58 TPA",
          "Section 130 TPA",
          "Section 172 Contract Act",
          "Section 19 BR Act"
        ],
        "a": 1,
        "e": "Section 130 of the Transfer of Property Act."
      },
      {
        "t": "Company Law",
        "q": "A charge created by a company must be registered with the Registrar of Companies within:",
        "o": [
          "15 days",
          "30 days",
          "60 days",
          "90 days"
        ],
        "a": 1,
        "e": "30 days under Section 77, extendable on payment of additional fees."
      },
      {
        "t": "Company Law",
        "q": "The board of a company can borrow beyond its paid-up capital, free reserves and securities premium only with a special resolution under:",
        "o": [
          "Section 77",
          "Section 179",
          "Section 180(1)(c)",
          "Section 186"
        ],
        "a": 2,
        "e": "Section 180(1)(c). Banks check this before lending."
      },
      {
        "t": "Company Law",
        "q": "The maximum number of members of a private company is:",
        "o": [
          "50",
          "100",
          "200",
          "500"
        ],
        "a": 2,
        "e": "200, excluding employees. A public company needs at least 7 members."
      },
      {
        "t": "Partnership",
        "q": "The maximum number of partners in a partnership firm (under Companies Act rules) is:",
        "o": [
          "10",
          "20",
          "50",
          "100"
        ],
        "a": 2,
        "e": "50."
      },
      {
        "t": "Partnership",
        "q": "An unregistered partnership firm:",
        "o": [
          "Is illegal",
          "Cannot sue third parties to enforce contract rights (Section 69)",
          "Cannot open a bank account",
          "Cannot borrow"
        ],
        "a": 1,
        "e": "Registration is optional, but an unregistered firm cannot sue to enforce contracts."
      },
      {
        "t": "LLP",
        "q": "An LLP must have at least how many designated partners?",
        "o": [
          "1",
          "2",
          "3",
          "7"
        ],
        "a": 1,
        "e": "Two, under the LLP Act, 2008."
      },
      {
        "t": "Stamp Act",
        "q": "A document that is not properly stamped:",
        "o": [
          "Is void",
          "Is not admissible as evidence until duty and penalty are paid",
          "Is valid for all purposes",
          "Is a criminal offence"
        ],
        "a": 1,
        "e": "Section 35 of the Indian Stamp Act, 1899."
      },
      {
        "t": "HUF",
        "q": "In an HUF account, the account is operated by:",
        "o": [
          "All coparceners jointly",
          "The Karta",
          "The eldest daughter",
          "A court-appointed manager"
        ],
        "a": 1,
        "e": "The Karta. Since 2005, daughters are also coparceners."
      },
      {
        "t": "Trade Finance",
        "q": "Documentary letters of credit are governed by:",
        "o": [
          "UCP 600",
          "URC 522",
          "URDG 758",
          "ISP98"
        ],
        "a": 0,
        "e": "UCP 600 of the ICC. URC 522 covers collections and URDG 758 demand guarantees."
      },
      {
        "t": "Contract Act",
        "q": "Consent obtained by threatening to commit an act forbidden by the IPC is:",
        "o": [
          "Undue influence",
          "Coercion (Section 15)",
          "Fraud",
          "Misrepresentation"
        ],
        "a": 1,
        "e": "Coercion. Such a contract is voidable by the party coerced."
      },
      {
        "t": "Powers of Attorney",
        "q": "Powers of attorney are governed by:",
        "o": [
          "Powers of Attorney Act, 1882",
          "Contract Act only",
          "Registration Act only",
          "Trusts Act"
        ],
        "a": 0,
        "e": "Powers of Attorney Act, 1882. A power of attorney ends on the principal’s death or insolvency."
      }
    ],
    "group": "laws"
  },
  {
    "id": "law6",
    "name": "KYC/AML & other laws",
    "sub": "PMLA, KYC, consumer protection, RTI, IT Act, new criminal laws",
    "qs": [
      {
        "t": "PMLA",
        "q": "The offence of money laundering is defined in which section of the PMLA, 2002?",
        "o": [
          "Section 2",
          "Section 3",
          "Section 12",
          "Section 45"
        ],
        "a": 1,
        "e": "Section 3. Section 4 sets punishment of 3 to 7 years (up to 10 for NDPS cases)."
      },
      {
        "t": "PMLA",
        "q": "Banks must keep transaction and KYC records for at least how long after the relationship ends or the transaction?",
        "o": [
          "3 years",
          "5 years",
          "8 years",
          "10 years"
        ],
        "a": 1,
        "e": "5 years under PMLA Section 12 and the KYC Master Direction."
      },
      {
        "t": "PMLA",
        "q": "A Suspicious Transaction Report must be filed with FIU-IND:",
        "o": [
          "Within 24 hours",
          "Within 7 working days of being satisfied the transaction is suspicious",
          "By the 15th of next month",
          "Within 30 days"
        ],
        "a": 1,
        "e": "Within 7 working days of reaching that conclusion."
      },
      {
        "t": "PMLA",
        "q": "The Counterfeit Currency Report is filed with FIU-IND:",
        "o": [
          "Daily",
          "By the 15th of the following month",
          "Within 7 days",
          "Quarterly"
        ],
        "a": 1,
        "e": "By the 15th of the next month, like the CTR."
      },
      {
        "t": "PMLA",
        "q": "Under PMLA rules (2023), a beneficial owner of a company is a person holding more than:",
        "o": [
          "5%",
          "10%",
          "15%",
          "25%"
        ],
        "a": 1,
        "e": "10% ownership or entitlement, reduced from 25% in 2023."
      },
      {
        "t": "KYC",
        "q": "Which is NOT an Officially Valid Document for KYC?",
        "o": [
          "Passport",
          "Driving licence",
          "PAN card",
          "Voter ID"
        ],
        "a": 2,
        "e": "PAN (or Form 60) is mandatory but is not an OVD. Proof of Aadhaar possession, NREGA job card and NPR letter are OVDs."
      },
      {
        "t": "KYC",
        "q": "The authority responsible for ensuring PMLA reporting in a bank is the:",
        "o": [
          "Chief Risk Officer",
          "Principal Officer",
          "Company Secretary",
          "Chief Vigilance Officer"
        ],
        "a": 1,
        "e": "The Principal Officer, supported by a Designated Director."
      },
      {
        "t": "KYC",
        "q": "CKYC records are maintained by:",
        "o": [
          "RBI",
          "NPCI",
          "CERSAI",
          "UIDAI"
        ],
        "a": 2,
        "e": "CERSAI runs the Central KYC Records Registry."
      },
      {
        "t": "Consumer Protection",
        "q": "Under the Consumer Protection Act, 2019 (as revised in 2021), District Commissions hear claims up to:",
        "o": [
          "₹20 lakh",
          "₹50 lakh",
          "₹1 crore",
          "₹2 crore"
        ],
        "a": 1,
        "e": "Up to ₹50 lakh. State Commissions handle ₹50 lakh to ₹2 crore, National above ₹2 crore."
      },
      {
        "t": "Consumer Protection",
        "q": "A consumer complaint must be filed within how long of the cause of action?",
        "o": [
          "6 months",
          "1 year",
          "2 years",
          "3 years"
        ],
        "a": 2,
        "e": "2 years."
      },
      {
        "t": "IT Act",
        "q": "Identity theft, such as misusing someone’s password or electronic signature, is an offence under which section of the IT Act, 2000?",
        "o": [
          "Section 43",
          "Section 66C",
          "Section 67",
          "Section 72"
        ],
        "a": 1,
        "e": "Section 66C. Section 66D covers cheating by personation using computers."
      },
      {
        "t": "RTI",
        "q": "Under the RTI Act, 2005, information must normally be supplied within:",
        "o": [
          "15 days",
          "30 days",
          "45 days",
          "60 days"
        ],
        "a": 1,
        "e": "30 days, or 48 hours where life or liberty is involved."
      },
      {
        "t": "RTI",
        "q": "Which is NOT a public authority under the RTI Act?",
        "o": [
          "RBI",
          "State Bank of India",
          "A private sector bank",
          "NABARD"
        ],
        "a": 2,
        "e": "Private banks are not covered, though RBI can share information about them."
      },
      {
        "t": "Credit Information",
        "q": "Each Credit Information Company must give an individual how many free full credit reports a year?",
        "o": [
          "None",
          "1",
          "2",
          "4"
        ],
        "a": 1,
        "e": "One free full report a year from each CIC."
      },
      {
        "t": "Criminal Law",
        "q": "From 1 July 2024, the Indian Penal Code was replaced by:",
        "o": [
          "Bharatiya Nagarik Suraksha Sanhita",
          "Bharatiya Nyaya Sanhita, 2023",
          "Bharatiya Sakshya Adhiniyam",
          "Indian Criminal Code"
        ],
        "a": 1,
        "e": "BNS. The CrPC was replaced by BNSS and the Evidence Act by BSA."
      },
      {
        "t": "Criminal Law",
        "q": "The Indian Evidence Act, 1872 was replaced from 1 July 2024 by:",
        "o": [
          "Bharatiya Sakshya Adhiniyam, 2023",
          "Bharatiya Nyaya Sanhita, 2023",
          "Digital Evidence Act",
          "BNSS"
        ],
        "a": 0,
        "e": "The Bharatiya Sakshya Adhiniyam, 2023."
      },
      {
        "t": "Economic Offences",
        "q": "A person can be declared a Fugitive Economic Offender if the offence involves at least:",
        "o": [
          "₹10 crore",
          "₹50 crore",
          "₹100 crore",
          "₹500 crore"
        ],
        "a": 2,
        "e": "₹100 crore, under the Fugitive Economic Offenders Act, 2018."
      },
      {
        "t": "Unclaimed Deposits",
        "q": "RBI’s central portal for searching unclaimed deposits across banks is:",
        "o": [
          "UDGAM",
          "SAKSHAM",
          "PRAVAAH",
          "SACHET"
        ],
        "a": 0,
        "e": "UDGAM, launched in 2023. PRAVAAH is for regulatory applications and SACHET for reporting illegal deposit-taking."
      },
      {
        "t": "Regulators",
        "q": "IRDAI was constituted under:",
        "o": [
          "Insurance Act, 1938",
          "IRDA Act, 1999",
          "LIC Act, 1956",
          "SEBI Act, 1992"
        ],
        "a": 1,
        "e": "The IRDA Act, 1999."
      },
      {
        "t": "Regulators",
        "q": "PFRDA got statutory status under:",
        "o": [
          "PFRDA Act, 2013",
          "NPS Act, 2004",
          "EPF Act, 1952",
          "SEBI Act, 1992"
        ],
        "a": 0,
        "e": "The PFRDA Act, 2013."
      },
      {
        "t": "Factoring",
        "q": "The law governing factoring of receivables (amended in 2021) is:",
        "o": [
          "SARFAESI Act",
          "Factoring Regulation Act, 2011",
          "TReDS Act",
          "MSMED Act"
        ],
        "a": 1,
        "e": "Factoring Regulation Act, 2011. The 2021 amendment widened who can do factoring."
      },
      {
        "t": "MSME",
        "q": "Under the MSMED Act, 2006, a buyer must pay an MSE supplier within the agreed period, which cannot exceed:",
        "o": [
          "30 days",
          "45 days (15 days if there is no agreement)",
          "60 days",
          "90 days"
        ],
        "a": 1,
        "e": "45 days at most, or 15 days without a written agreement. Delays attract compound interest at three times the RBI bank rate."
      },
      {
        "t": "Benami",
        "q": "Benami transactions are governed by:",
        "o": [
          "PMLA, 2002",
          "Prohibition of Benami Property Transactions Act, 1988 (amended 2016)",
          "FEMA, 1999",
          "Income-tax Act, 2025"
        ],
        "a": 1,
        "e": "The 1988 Act, substantially amended in 2016."
      },
      {
        "t": "FEMA",
        "q": "Contraventions of FEMA are:",
        "o": [
          "Criminal offences",
          "Civil in nature and can be compounded",
          "Non-compoundable",
          "Handled only by police"
        ],
        "a": 1,
        "e": "FEMA is a civil law. Contraventions can be compounded by RBI or the Enforcement Directorate."
      },
      {
        "t": "Cyber Fraud",
        "q": "The national helpline number for reporting cyber financial fraud is:",
        "o": [
          "100",
          "1930",
          "1098",
          "14440"
        ],
        "a": 1,
        "e": "1930, or online at cybercrime.gov.in."
      }
    ],
    "group": "laws"
  },
  {
    "id": "upd1",
    "group": "updates",
    "name": "Banking Updates · Set 1",
    "sub": "Jan–Feb 2026 · RBI circulars, schemes, payments, insurance",
    "qs": [
      {
        "t": "Current Accounts",
        "q": "Under RBI’s revised current-account rules effective 1 April 2026, a bank can open a current or OD account without restriction if the borrower’s total banking-system exposure (fund and non-fund based) is below:",
        "o": [
          "₹5 crore",
          "₹10 crore",
          "₹15 crore",
          "₹20 crore"
        ],
        "a": 1,
        "e": "The threshold is ₹10 crore of aggregate exposure across all banks, counting both fund-based and non-fund-based limits."
      },
      {
        "t": "Current Accounts",
        "q": "If a bank finds it is no longer eligible to keep a customer’s current/OD account, it must convert it to a collection account or close it within:",
        "o": [
          "2 months",
          "3 months",
          "4 months",
          "6 months"
        ],
        "a": 1,
        "e": "Three months from noticing the ineligibility. The customer must be told within one month."
      },
      {
        "t": "FEMA",
        "q": "Under the amended FEMA rules, travellers (other than those from Pakistan and Bangladesh) carrying Indian currency notes below ₹100 denomination face a limit of:",
        "o": [
          "₹5,000",
          "₹15,000",
          "₹25,000",
          "No limit"
        ],
        "a": 3,
        "e": "There is no cap for notes below ₹100 for this category of traveller."
      },
      {
        "t": "Credit Information",
        "q": "From 1 July 2026, lenders must report credit information to Credit Information Companies:",
        "o": [
          "Monthly",
          "Fortnightly (1st and 16th)",
          "Weekly, as on the 9th, 16th, 23rd and last day of the month",
          "Every two months"
        ],
        "a": 2,
        "e": "Reporting moved to four fixed dates a month: the 9th, 16th, 23rd and month-end."
      },
      {
        "t": "D-SIBs",
        "q": "Which bank is NOT on RBI’s 2025 list of Domestic Systemically Important Banks?",
        "o": [
          "SBI",
          "Bank of India",
          "HDFC Bank",
          "ICICI Bank"
        ],
        "a": 1,
        "e": "The three D-SIBs are SBI, HDFC Bank and ICICI Bank."
      },
      {
        "t": "Insurance",
        "q": "The Sabka Bima Sabki Raksha (Amendment of Insurance Laws) Bill, 2025 cut the Net Owned Fund requirement for foreign reinsurance branches from ₹5,000 crore to:",
        "o": [
          "₹4,000 crore",
          "₹2,500 crore",
          "₹1,000 crore",
          "₹3,000 crore"
        ],
        "a": 2,
        "e": "The NOF requirement fell to ₹1,000 crore."
      },
      {
        "t": "Government Schemes",
        "q": "The UPI-linked RuPay credit card for PM-SVANidhi borrowers who repaid the second tranche has a maximum limit of:",
        "o": [
          "₹10,000",
          "₹15,000",
          "₹20,000",
          "₹30,000"
        ],
        "a": 3,
        "e": "Up to ₹30,000, usually starting at ₹10,000 and raised with good usage. Loan tranches are ₹15,000, ₹25,000 and ₹50,000."
      },
      {
        "t": "UPI",
        "q": "Which BHIM feature lets a user authorise trusted contacts to pay from their account within a set monthly limit?",
        "o": [
          "BHIM Vistar",
          "UPI Circle",
          "UPI Delegate",
          "UPI ACT"
        ],
        "a": 1,
        "e": "UPI Circle allows partial or full delegation of payments to trusted secondary users."
      },
      {
        "t": "UPI",
        "q": "Under UPI Circle full delegation, the monthly spending limit the primary user can set is up to:",
        "o": [
          "₹5,000",
          "₹10,000",
          "₹15,000",
          "₹20,000"
        ],
        "a": 2,
        "e": "Up to ₹15,000 a month under full delegation."
      },
      {
        "t": "Data Protection",
        "q": "Under the DPDP Act, 2023, the maximum penalty for a Data Fiduciary failing to take reasonable security safeguards against a data breach is:",
        "o": [
          "₹50 crore",
          "₹150 crore",
          "₹200 crore",
          "₹250 crore"
        ],
        "a": 3,
        "e": "Up to ₹250 crore per contravention. The Data Protection Board decides the actual amount."
      },
      {
        "t": "Data Protection",
        "q": "Under the DPDP Act, 2023, failing to notify the Board or affected persons about a personal data breach can attract a penalty of up to:",
        "o": [
          "₹10,000",
          "₹150 crore",
          "₹200 crore",
          "₹250 crore"
        ],
        "a": 2,
        "e": "Up to ₹200 crore, separate from the ₹250 crore safeguards penalty."
      },
      {
        "t": "Taxation",
        "q": "Section 44C caps the deduction for head-office expenses of a foreign company’s Indian business at what share of adjusted total income?",
        "o": [
          "5%",
          "10%",
          "15%",
          "20%"
        ],
        "a": 0,
        "e": "5%. The provision continues as Section 60 of the Income-tax Act, 2025."
      },
      {
        "t": "Ombudsman",
        "q": "In RBI’s Ombudsman Scheme annual report for FY 2024-25, which category of banks drew the most complaints?",
        "o": [
          "Public sector banks",
          "Private sector banks",
          "Payments banks",
          "Small finance banks"
        ],
        "a": 1,
        "e": "Private banks had about 37.5% of complaints against about 34.8% for public sector banks. Loans and credit cards were the top grievances."
      },
      {
        "t": "Ombudsman",
        "q": "The Reserve Bank–Integrated Ombudsman Scheme (RB-IOS), 2026 takes effect from:",
        "o": [
          "1 July 2026",
          "1 January 2026",
          "1 June 2026",
          "1 September 2026"
        ],
        "a": 0,
        "e": "RB-IOS 2026 came into force on 1 July 2026."
      },
      {
        "t": "Ombudsman",
        "q": "Under RB-IOS 2026, an RBI Ombudsman or Deputy Ombudsman is appointed for a term of up to:",
        "o": [
          "2 years",
          "5 years",
          "4 years",
          "3 years"
        ],
        "a": 3,
        "e": "Appointments are for three years at a time."
      },
      {
        "t": "Ombudsman",
        "q": "The Appellate Authority under RB-IOS 2026 is:",
        "o": [
          "Deputy Governor in charge of CEPD",
          "Executive Director in charge of the Consumer Education and Protection Department (CEPD)",
          "Deputy Governor in charge of Banking Regulation",
          "Executive Director in charge of Banking Regulation"
        ],
        "a": 1,
        "e": "Appeals go to the Executive Director in charge of CEPD."
      },
      {
        "t": "Ombudsman",
        "q": "Under RB-IOS 2026, the maximum compensation an Ombudsman can award (loss + time, expense and harassment) is:",
        "o": [
          "₹10 lakh + ₹1 lakh",
          "₹20 lakh + ₹1 lakh",
          "₹30 lakh + ₹2 lakh",
          "₹30 lakh + ₹3 lakh"
        ],
        "a": 3,
        "e": "Up to ₹30 lakh for loss, plus up to ₹3 lakh for the complainant’s time, expenses and mental anguish."
      },
      {
        "t": "Ombudsman",
        "q": "If a bank does not reply within 30 days or the reply is unsatisfactory, the customer can approach the Ombudsman within:",
        "o": [
          "1 year",
          "1 year and 1 month",
          "60 days",
          "90 days"
        ],
        "a": 3,
        "e": "90 days from the later of the 30-day expiry or the bank’s last reply."
      },
      {
        "t": "Supervision",
        "q": "The Supervisory Data Quality Index (sDQI) of scheduled commercial banks for the quarter ended September 2025 was:",
        "o": [
          "89.9",
          "89.2",
          "90.7",
          "91.2"
        ],
        "a": 2,
        "e": "90.7, up from 89.9 in June 2025. It later reached 93.3 in June 2026."
      },
      {
        "t": "Forex",
        "q": "Which body was recognised by RBI as a Self-Regulatory Organisation for Authorised Dealers?",
        "o": [
          "FIMMDA",
          "IBA",
          "FEDAI",
          "FBIL"
        ],
        "a": 2,
        "e": "FEDAI (Foreign Exchange Dealers’ Association of India)."
      },
      {
        "t": "Capital Adequacy",
        "q": "RBI added ratings of which agency for risk-weighting claims on non-resident corporates?",
        "o": [
          "India Ratings",
          "CRISIL International Ratings",
          "CareEdge Global IFSC Ltd",
          "Brickwork Ratings"
        ],
        "a": 2,
        "e": "CareEdge Global IFSC Limited."
      },
      {
        "t": "Rural Employment",
        "q": "The VB-G RAM G Act, 2025 guarantees each rural household at least how many days of wage employment a year?",
        "o": [
          "100",
          "150",
          "200",
          "125"
        ],
        "a": 3,
        "e": "125 days, up from the 100-day benchmark under MGNREGA."
      },
      {
        "t": "Agri Credit",
        "q": "Under the Modified Interest Subvention Scheme for FY 2025-26, KCC short-term loans up to what amount get what subvention and prompt-repayment incentive?",
        "o": [
          "₹3 lakh; 1.5%; 3%",
          "₹5 lakh; 1.5%; 3%",
          "₹3 lakh; 2%; 3%",
          "₹5 lakh; 2%; 3%"
        ],
        "a": 0,
        "e": "Up to ₹3 lakh (₹2 lakh for allied activities), 1.5% subvention and 3% prompt-repayment incentive."
      },
      {
        "t": "Export Credit",
        "q": "Under NIRYAT PROTSAHAN, MSME exporters get interest subvention on rupee export credit of:",
        "o": [
          "2.5%, capped at ₹50 lakh a year",
          "2.5%, capped at ₹100 lakh a year",
          "2.75%, capped at ₹50 lakh a year",
          "2.75%, capped at ₹100 lakh a year"
        ],
        "a": 2,
        "e": "2.75%, with a maximum benefit of ₹50 lakh per financial year."
      },
      {
        "t": "FEMA",
        "q": "After the FEMA amendment effective 1 October 2026, export proceeds of goods and services must be realised and repatriated within:",
        "o": [
          "6 months",
          "9 months",
          "15 months",
          "18 months"
        ],
        "a": 1,
        "e": "The period went from 9 to 15 months in Nov 2025 as trade relief, then back to 9 months from 1 Oct 2026. Rupee-invoiced exports get 12 months."
      }
    ]
  },
  {
    "id": "upd2",
    "group": "updates",
    "name": "Banking Updates · Set 2",
    "sub": "Feb–Apr 2026 · RBI circulars, schemes, payments, insurance",
    "qs": [
      {
        "t": "Internal Ombudsman",
        "q": "The maximum age for appointment as a bank’s Internal Ombudsman or Deputy Internal Ombudsman is:",
        "o": [
          "65 years",
          "68 years",
          "70 years",
          "75 years"
        ],
        "a": 2,
        "e": "70 years."
      },
      {
        "t": "RBI",
        "q": "RBI’s podcast series launched on 1 January 2026 to explain finance to the public is called:",
        "o": [
          "RBI Talks: Know Your Money",
          "RBI Talks: Paisa to Policy",
          "RBI Talks: Paisa to Wealth",
          "RBI Talks: Paisa Bolta Hai"
        ],
        "a": 1,
        "e": "\"RBI Talks: Paisa to Policy\". The first episode was on KYC."
      },
      {
        "t": "DFIs",
        "q": "The Union Cabinet approved ₹5,000 crore equity support for which development finance institution?",
        "o": [
          "EXIM Bank",
          "NABARD",
          "SIDBI",
          "NaBFID"
        ],
        "a": 2,
        "e": "SIDBI."
      },
      {
        "t": "Pensions",
        "q": "The Cabinet extended Atal Pension Yojana up to:",
        "o": [
          "2029-30",
          "2030-31",
          "2031-32",
          "2032-33"
        ],
        "a": 1,
        "e": "Up to 2030-31."
      },
      {
        "t": "Acquisition Finance",
        "q": "Under RBI’s acquisition-financing directions, the acquiring company must have a minimum net worth of:",
        "o": [
          "₹100 crore",
          "₹250 crore",
          "₹500 crore",
          "₹1,000 crore"
        ],
        "a": 2,
        "e": "₹500 crore."
      },
      {
        "t": "Acquisition Finance",
        "q": "An acquisition financed by a bank must be completed within how long of the acquisition agreement?",
        "o": [
          "12 months",
          "18 months",
          "24 months",
          "36 months"
        ],
        "a": 0,
        "e": "12 months."
      },
      {
        "t": "Acquisition Finance",
        "q": "Bank finance for an acquisition cannot exceed what share of the acquisition value as independently assessed by the bank?",
        "o": [
          "25%",
          "40%",
          "60%",
          "75%"
        ],
        "a": 3,
        "e": "75%. The acquirer brings at least 25% as margin."
      },
      {
        "t": "Acquisition Finance",
        "q": "After the acquisition, the acquirer’s consolidated debt-to-equity must stay at or below:",
        "o": [
          "2.5:1",
          "3:1",
          "2:1",
          "4:1"
        ],
        "a": 1,
        "e": "3:1, on a continuous basis."
      },
      {
        "t": "Acquisition Finance",
        "q": "A listed acquirer may take bridge finance to meet its 25% margin for a maximum tenure of:",
        "o": [
          "6 months",
          "9 months",
          "18 months",
          "12 months"
        ],
        "a": 3,
        "e": "12 months."
      },
      {
        "t": "Capital Market Lending",
        "q": "The maximum loan a bank may give an individual to subscribe to an IPO is:",
        "o": [
          "₹1 crore",
          "₹10 lakh",
          "₹30 lakh",
          "₹25 lakh"
        ],
        "a": 3,
        "e": "₹25 lakh per individual."
      },
      {
        "t": "Capital Market Lending",
        "q": "Under the revised norms, the ceiling on a bank loan to an individual against shares is:",
        "o": [
          "₹20 lakh",
          "₹25 lakh",
          "₹50 lakh",
          "₹1 crore"
        ],
        "a": 3,
        "e": "₹1 crore."
      },
      {
        "t": "MSME",
        "q": "From 1 April 2026, banks must not take collateral for loans to Micro and Small Enterprises up to:",
        "o": [
          "₹10 lakh",
          "₹15 lakh",
          "₹20 lakh",
          "₹30 lakh"
        ],
        "a": 2,
        "e": "Doubled from ₹10 lakh to ₹20 lakh, the first change since 2010. Banks may go up to ₹25 lakh for units with a good track record."
      },
      {
        "t": "Customs",
        "q": "Under the revised baggage rules, duty-free jewellery for a resident returning from abroad is:",
        "o": [
          "20 g (female) / 10 g (others)",
          "25 g / 15 g",
          "40 g (female) / 20 g (others)",
          "50 g / 25 g"
        ],
        "a": 2,
        "e": "40 grams for a female passenger and 20 grams for others."
      },
      {
        "t": "Priority Sector",
        "q": "Bank loans to which entity for on-lending to cooperative societies now qualify as priority sector?",
        "o": [
          "NBFCs",
          "Housing finance companies",
          "National Dairy Development Board",
          "National Cooperative Development Corporation (NCDC)"
        ],
        "a": 3,
        "e": "Loans to NCDC for on-lending to cooperatives count under the respective PSL categories."
      },
      {
        "t": "Derivatives",
        "q": "From 1 January 2027, the Unique Transaction Identifier for OTC derivatives can be up to how many characters?",
        "o": [
          "12",
          "20",
          "36",
          "52"
        ],
        "a": 3,
        "e": "Up to 52 characters, starting with the LEI of the generating entity, per CPMI-IOSCO guidance."
      },
      {
        "t": "ECB",
        "q": "Trade credit with a tenor beyond how many years is treated as an External Commercial Borrowing?",
        "o": [
          "2 years",
          "3 years",
          "5 years",
          "7 years"
        ],
        "a": 1,
        "e": "Beyond 3 years."
      },
      {
        "t": "ECB",
        "q": "Under the revised ECB framework, an Indian company can borrow up to:",
        "o": [
          "USD 1 bn or 200% of net worth",
          "USD 2 bn or 200% of net worth",
          "USD 1 bn or 300% of net worth",
          "USD 2 bn or 100% of net worth"
        ],
        "a": 2,
        "e": "USD 1 billion or 300% of net worth."
      },
      {
        "t": "Deposit Insurance",
        "q": "The proposed formula for risk-based deposit insurance premium is:",
        "o": [
          "Card rate × (1 − risk-model incentive) × (1 − vintage incentive)",
          "Card rate × (1 + risk-model incentive) × (1 − vintage incentive)",
          "Card rate × (1 − risk-model incentive) × (1 + vintage incentive)",
          "Card rate × (1 + risk-model incentive) ÷ (1 − vintage incentive)"
        ],
        "a": 0,
        "e": "Both incentives reduce the card rate, rewarding safer and older banks."
      },
      {
        "t": "Digital Payments",
        "q": "RBI’s Digital Payments Index for September 2025 (base March 2018 = 100) was:",
        "o": [
          "493.22",
          "498.12",
          "505.12",
          "516.76"
        ],
        "a": 3,
        "e": "516.76. It reached 536.85 by March 2026."
      },
      {
        "t": "AI in Payments",
        "q": "The domain-specific AI model built by NPCI for payments and integrated with UPI HelpAssistant is:",
        "o": [
          "QUICK",
          "AI-HELP",
          "AI-NPCI",
          "FiMI (Finance Model for India)"
        ],
        "a": 3,
        "e": "FiMI, the Finance Model for India."
      },
      {
        "t": "Income-tax Act 2025",
        "q": "Under the Income-tax Act, 2025, \"previous year\" and \"assessment year\" are replaced by:",
        "o": [
          "Financial Year",
          "Tax Calculation Year",
          "Tax Year",
          "Income Year"
        ],
        "a": 2,
        "e": "A single \"tax year\", the 12 months starting 1 April."
      },
      {
        "t": "Income-tax Act 2025",
        "q": "Under the Income-tax Act, 2025, TDS provisions are consolidated in which sections?",
        "o": [
          "354 & 365",
          "194 & 197",
          "392 & 393",
          "415 & 416"
        ],
        "a": 2,
        "e": "Sections 392 and 393."
      },
      {
        "t": "Income-tax Act 2025",
        "q": "Forms 15G and 15H are replaced under Section 393(6) by:",
        "o": [
          "Form 221",
          "Forms 221 & 222",
          "Form 121",
          "Forms 121 & 122"
        ],
        "a": 2,
        "e": "A single Form 121."
      },
      {
        "t": "Income-tax Act 2025",
        "q": "Forms 15CA and 15CB for foreign remittances are replaced by:",
        "o": [
          "Forms 221 & 222",
          "Forms 12 & 13",
          "Forms 16AB & 16CD",
          "Forms 145 & 146"
        ],
        "a": 3,
        "e": "Forms 145 and 146."
      },
      {
        "t": "Income-tax Act 2025",
        "q": "Form 16 (salary TDS) and Form 16A (non-salary TDS) are replaced respectively by:",
        "o": [
          "Forms 150, 151",
          "Forms 135, 136",
          "Forms 145, 146",
          "Forms 130, 131"
        ],
        "a": 3,
        "e": "Form 130 and Form 131."
      }
    ]
  },
  {
    "id": "upd3",
    "group": "updates",
    "name": "Banking Updates · Set 3",
    "sub": "Apr–May 2026 · RBI circulars, schemes, payments, insurance",
    "qs": [
      {
        "t": "Dividends",
        "q": "Under RBI’s latest norms, a bank’s total dividend cannot exceed what share of profit after tax?",
        "o": [
          "50%",
          "60%",
          "65%",
          "75%"
        ],
        "a": 3,
        "e": "75% of PAT, within RBI’s prescribed limits."
      },
      {
        "t": "Company Law",
        "q": "The revised thresholds for a \"Small Company\" (paid-up capital and turnover) are up to:",
        "o": [
          "₹4 cr & ₹40 cr",
          "₹5 cr & ₹50 cr",
          "₹7.5 cr & ₹75 cr",
          "₹10 cr & ₹100 cr"
        ],
        "a": 3,
        "e": "Paid-up capital up to ₹10 crore and turnover up to ₹100 crore."
      },
      {
        "t": "Credit Guarantee",
        "q": "Guarantee cover under the Credit Guarantee Scheme for Microfinance Institutions 2.0 (CGSMFI 2.0) is provided by:",
        "o": [
          "CGTMSE",
          "NCGTC",
          "IFCI",
          "NABARD"
        ],
        "a": 1,
        "e": "NCGTC. The scheme targets ₹20,000 crore of lending to about 36 lakh borrowers."
      },
      {
        "t": "MSME",
        "q": "Under the modified Mutual Credit Guarantee Scheme for MSMEs (MCGS-MSME), the maximum guaranteed loan for exporters is:",
        "o": [
          "₹10 crore",
          "₹20 crore",
          "₹25 crore",
          "₹50 crore"
        ],
        "a": 1,
        "e": "₹20 crore."
      },
      {
        "t": "Government Finance",
        "q": "RBI’s Ways and Means Advances limit for the Centre for H1 of FY 2026-27 is:",
        "o": [
          "₹1,00,000 crore",
          "₹1,50,000 crore",
          "₹2,00,000 crore",
          "₹2,50,000 crore"
        ],
        "a": 3,
        "e": "₹2.5 lakh crore. WMA covers temporary mismatches in government receipts and payments."
      },
      {
        "t": "MSME",
        "q": "The maximum limit on the new micro credit card for micro enterprises with CGTMSE cover is:",
        "o": [
          "₹1 lakh",
          "₹2.5 lakh",
          "₹4 lakh",
          "₹5 lakh"
        ],
        "a": 3,
        "e": "₹5 lakh."
      },
      {
        "t": "Forex",
        "q": "Authorised Dealers’ end-of-day Net Open Position in INR in the onshore deliverable market must not exceed:",
        "o": [
          "US$ 100 million",
          "US$ 50 million",
          "US$ 25 million",
          "US$ 10 million"
        ],
        "a": 0,
        "e": "US$ 100 million."
      },
      {
        "t": "Export Support",
        "q": "The nodal agency for the ₹497 crore RELIEF scheme for exporters hit by the West Asia crisis is:",
        "o": [
          "RBI",
          "EXIM Bank",
          "ECGC Ltd",
          "SIDBI"
        ],
        "a": 2,
        "e": "ECGC Ltd."
      },
      {
        "t": "LEI",
        "q": "For non-derivative forex transactions, an LEI is needed for transactions of at least:",
        "o": [
          "USD 1 million",
          "USD 2 million",
          "USD 5 million",
          "USD 10 million"
        ],
        "a": 0,
        "e": "USD 1 million or equivalent."
      },
      {
        "t": "Payments",
        "q": "The theme of RBI’s Payments Vision 2028 is:",
        "o": [
          "Shaping India’s Payment Frontier",
          "Shaping India’s Future",
          "Secure Payment Framework",
          "India Grows Digitally"
        ],
        "a": 0,
        "e": "\"Shaping India’s Payment Frontier\"."
      },
      {
        "t": "RBI Strategy",
        "q": "RBI’s medium-term strategy framework for 2026-29 is called:",
        "o": [
          "Utkarsh 2.0",
          "Utkarsh 3.0",
          "Vision 4.0",
          "Daksh 3.0"
        ],
        "a": 1,
        "e": "Utkarsh 3.0. Daksh is RBI’s supervisory monitoring system."
      },
      {
        "t": "Cooperatives",
        "q": "The cooperative-led ride-hailing platform launched by the Ministry of Cooperation is:",
        "o": [
          "Sahakar Taxi",
          "India Taxi",
          "Bharat Taxi",
          "Sarathi Taxi"
        ],
        "a": 2,
        "e": "Bharat Taxi."
      },
      {
        "t": "Fiscal",
        "q": "Which state topped NITI Aayog’s Fiscal Health Index 2026 (for FY 2023-24)?",
        "o": [
          "Kerala",
          "Goa",
          "Odisha",
          "Gujarat"
        ],
        "a": 2,
        "e": "Odisha."
      },
      {
        "t": "Housing Finance",
        "q": "The NHB portal that helps defence and government personnel get home loans from their posting location is:",
        "o": [
          "Gruh Vikas",
          "Gruh Samruddhi",
          "Gruh Sugam",
          "Gruh Samarth"
        ],
        "a": 2,
        "e": "Gruh Sugam."
      },
      {
        "t": "Bilateral",
        "q": "India renewed its USD 75 billion Bilateral Swap Arrangement with:",
        "o": [
          "Australia",
          "UK",
          "France",
          "Japan"
        ],
        "a": 3,
        "e": "Japan."
      },
      {
        "t": "E-mandates",
        "q": "Under RBI’s 2026 e-mandate framework, the pre-debit notification must reach the customer at least:",
        "o": [
          "2 working days before",
          "3 working days before",
          "5 working days before",
          "24 hours before"
        ],
        "a": 3,
        "e": "At least 24 hours before the debit."
      },
      {
        "t": "E-mandates",
        "q": "Recurring e-mandates for insurance premiums, mutual funds and credit card bills can run without additional factor authentication up to:",
        "o": [
          "₹5,000",
          "₹15,000",
          "₹1 lakh",
          "₹5 lakh"
        ],
        "a": 2,
        "e": "₹1 lakh per transaction for these categories. The general limit is ₹15,000."
      },
      {
        "t": "Cross-border Payments",
        "q": "For faster inward cross-border payments, RBI advised that Nostro account credits be reconciled at intervals not exceeding:",
        "o": [
          "2 hours",
          "4 hours",
          "24 hours",
          "1 hour"
        ],
        "a": 3,
        "e": "One hour."
      },
      {
        "t": "G-Secs",
        "q": "The coupon on GOI Floating Rate Bond 2028 for 4 April to 3 October 2026 was:",
        "o": [
          "6.00%",
          "6.15%",
          "6.17%",
          "6.25%"
        ],
        "a": 2,
        "e": "6.17%, reset every half-year."
      },
      {
        "t": "FPI",
        "q": "FPI limits for FY 2026-27 under the general route in G-Secs, SDLs and corporate bonds are:",
        "o": [
          "6%, 2% and 15%",
          "5%, 1% and 12%",
          "5%, 2% and 20%",
          "6%, 5% and 20%"
        ],
        "a": 0,
        "e": "6% of G-Secs, 2% of SDLs and 15% of corporate bonds outstanding."
      },
      {
        "t": "Insurance",
        "q": "Which is NOT a Domestic Systemically Important Insurer (D-SII) for FY 2025-26?",
        "o": [
          "LIC",
          "New India Assurance",
          "GIC Re",
          "Oriental Insurance"
        ],
        "a": 3,
        "e": "The D-SIIs are LIC, GIC Re and New India Assurance."
      },
      {
        "t": "Insurance",
        "q": "IRDAI mandated Ind AS for all insurers from:",
        "o": [
          "1 April 2027",
          "1 April 2028",
          "1 April 2029",
          "1 April 2026"
        ],
        "a": 3,
        "e": "1 April 2026."
      },
      {
        "t": "Export Credit",
        "q": "As trade relief, RBI allowed pre- and post-shipment export credit disbursed till 30 June 2026 to run for up to:",
        "o": [
          "180 days",
          "270 days",
          "360 days",
          "450 days"
        ],
        "a": 3,
        "e": "450 days, up from one year."
      },
      {
        "t": "Insurance",
        "q": "The National Reinsurer of India is:",
        "o": [
          "LIC",
          "New India Assurance",
          "GIC Re",
          "Oriental Insurance"
        ],
        "a": 2,
        "e": "GIC Re."
      },
      {
        "t": "Customer Service",
        "q": "Banks may waive or relax fees for customers in calamity-declared areas for up to:",
        "o": [
          "4 years",
          "3 years",
          "2 years",
          "1 year"
        ],
        "a": 3,
        "e": "Up to one year."
      }
    ]
  },
  {
    "id": "upd4",
    "group": "updates",
    "name": "Banking Updates · Set 4",
    "sub": "May–Jun 2026 · RBI circulars, schemes, payments, insurance",
    "qs": [
      {
        "t": "AI in Banking",
        "q": "Which bank launched SAMVAD, an AI-driven platform in 22 Indian languages?",
        "o": [
          "SBI",
          "Axis Bank",
          "PNB",
          "Bank of Baroda"
        ],
        "a": 3,
        "e": "Bank of Baroda."
      },
      {
        "t": "Payment Systems",
        "q": "The first private fintech to get direct membership of RBI’s Centralised Payment Systems is:",
        "o": [
          "Razorpay",
          "CRED",
          "Pay Point India Network",
          "PhonePe"
        ],
        "a": 2,
        "e": "Pay Point India Network."
      },
      {
        "t": "Insurance",
        "q": "The sovereign guarantee approved for the Bharat Maritime Insurance Pool is:",
        "o": [
          "₹10,000 crore",
          "₹12,980 crore",
          "₹15,980 crore",
          "₹7,500 crore"
        ],
        "a": 1,
        "e": "₹12,980 crore (about USD 1.4 billion)."
      },
      {
        "t": "Digital Economy",
        "q": "NITI Aayog’s DPI@2047 projects India’s Digital Public Infrastructure contribution to GDP rising from about 1% to what by 2030?",
        "o": [
          "2%",
          "3%",
          "4%",
          "5%"
        ],
        "a": 2,
        "e": "About 4% of GDP by 2030."
      },
      {
        "t": "PSUs",
        "q": "The government announced the merger of Power Finance Corporation with:",
        "o": [
          "NaBFID",
          "NARCL",
          "REC Ltd",
          "IFCI"
        ],
        "a": 2,
        "e": "REC Ltd, which is already a PFC subsidiary."
      },
      {
        "t": "Cooperative Banks",
        "q": "RBI’s capacity-building programme for Urban Cooperative Banks is:",
        "o": [
          "Mission Unnati",
          "Mission Growth",
          "Mission SAKSHAM",
          "Mission Prerana"
        ],
        "a": 2,
        "e": "Mission SAKSHAM."
      },
      {
        "t": "UPI",
        "q": "NPCI increased the limit for on-device biometric authentication in UPI (introduced at ₹5,000) to:",
        "o": [
          "₹10,000",
          "₹15,000",
          "₹20,000",
          "₹25,000"
        ],
        "a": 0,
        "e": "₹10,000. Biometric approval was launched on BHIM at ₹5,000."
      },
      {
        "t": "Capital Markets",
        "q": "SEBI recognised which agency under the Past Risk and Return Verification Agency (PaRRVA) initiative?",
        "o": [
          "CRISIL",
          "ICRA",
          "CARE Ratings",
          "India Ratings"
        ],
        "a": 2,
        "e": "CARE Ratings."
      },
      {
        "t": "AML",
        "q": "Which agency analyses and disseminates information on suspicious financial transactions?",
        "o": [
          "Enforcement Directorate",
          "FIU-IND",
          "CERT-In",
          "I4C"
        ],
        "a": 1,
        "e": "FIU-IND, under the Department of Revenue."
      },
      {
        "t": "ECLGS 5.0",
        "q": "Guarantee cover under ECLGS 5.0 is provided by:",
        "o": [
          "CGTMSE",
          "SIDBI",
          "IFCI",
          "NCGTC"
        ],
        "a": 3,
        "e": "NCGTC."
      },
      {
        "t": "ECLGS 5.0",
        "q": "Total credit proposed to flow through lenders under ECLGS 5.0 is:",
        "o": [
          "₹5,00,000 crore",
          "₹4,50,000 crore",
          "₹3,00,000 crore",
          "₹2,55,000 crore"
        ],
        "a": 3,
        "e": "₹2.55 lakh crore."
      },
      {
        "t": "ECLGS 5.0",
        "q": "Under ECLGS 5.0, the maximum facility for MSME/non-MSME borrowers and for airlines is respectively:",
        "o": [
          "₹50 cr, ₹1,000 cr",
          "₹100 cr, ₹1,000 cr",
          "₹50 cr, ₹500 cr",
          "₹100 cr, ₹1,500 cr"
        ],
        "a": 3,
        "e": "₹100 crore for MSME/non-MSME, ₹1,500 crore for airlines."
      },
      {
        "t": "ECLGS 5.0",
        "q": "Maximum tenure of ECLGS 5.0 credit for MSMEs/non-MSMEs (excluding airlines) is:",
        "o": [
          "7 years",
          "10 years",
          "5 years",
          "8 years"
        ],
        "a": 2,
        "e": "5 years."
      },
      {
        "t": "Forex",
        "q": "Minimum net worth for AD Category II and AD Category III is respectively:",
        "o": [
          "₹100 cr & ₹50 cr",
          "₹50 cr & ₹10 cr",
          "₹10 cr & ₹2 cr",
          "₹5 cr & ₹2 cr"
        ],
        "a": 2,
        "e": "₹10 crore and ₹2 crore."
      },
      {
        "t": "Forex",
        "q": "AD Category I/II dealers may appoint agents for limited forex business, called:",
        "o": [
          "Full-Fledged Money Changers",
          "Restricted Money Changers",
          "Free Forex Dealers",
          "Forex Correspondents"
        ],
        "a": 3,
        "e": "Forex Correspondents."
      },
      {
        "t": "Bank Accounts",
        "q": "RBI recently discontinued the requirement for commercial banks to maintain which reserve?",
        "o": [
          "Capital Reserve",
          "Statutory Reserve",
          "Investment Fluctuation Reserve",
          "Revaluation Reserve"
        ],
        "a": 2,
        "e": "The Investment Fluctuation Reserve."
      },
      {
        "t": "Capital",
        "q": "Banks can now include interim profits in CET1 capital on what basis?",
        "o": [
          "Quarterly",
          "Half-yearly",
          "Yearly",
          "Monthly"
        ],
        "a": 0,
        "e": "Quarterly."
      },
      {
        "t": "Capital",
        "q": "The main indicator RBI uses to decide the Countercyclical Capital Buffer is:",
        "o": [
          "GDP growth",
          "Inflation",
          "Credit-to-GDP gap",
          "Credit-deposit ratio"
        ],
        "a": 2,
        "e": "The credit-to-GDP gap."
      },
      {
        "t": "UCB Governance",
        "q": "A UCB director who has served 10 continuous years can be reappointed after a cooling-off of:",
        "o": [
          "3 years",
          "5 years",
          "7 years",
          "Never"
        ],
        "a": 0,
        "e": "3 years."
      },
      {
        "t": "Payments",
        "q": "Which payment system has the largest share of transaction value in India?",
        "o": [
          "NEFT",
          "RTGS",
          "IMPS",
          "UPI"
        ],
        "a": 1,
        "e": "RTGS leads by value. UPI leads by volume."
      },
      {
        "t": "Credit Cards",
        "q": "Which bank group has the largest share of outstanding credit cards?",
        "o": [
          "Public sector banks",
          "Private sector banks",
          "Foreign banks",
          "Small finance banks"
        ],
        "a": 1,
        "e": "Private sector banks."
      },
      {
        "t": "Financial Sector",
        "q": "The most profitable financial company in Q4 FY 2025-26 was:",
        "o": [
          "SBI",
          "HDFC Bank",
          "ICICI Bank",
          "LIC"
        ],
        "a": 3,
        "e": "LIC."
      },
      {
        "t": "Insurance",
        "q": "The total corpus of the Bharat Maritime Insurance Pool is:",
        "o": [
          "USD 1.5 billion",
          "USD 1.8 billion",
          "USD 2.0 billion",
          "USD 2.5 billion"
        ],
        "a": 0,
        "e": "About USD 1.5 billion, backed by a USD 1.4 billion (₹12,980 crore) sovereign guarantee."
      },
      {
        "t": "Regulators",
        "q": "The Financial Stability and Development Council (FSDC) is chaired by:",
        "o": [
          "RBI Governor",
          "Prime Minister",
          "Chief Economic Adviser",
          "Finance Minister"
        ],
        "a": 3,
        "e": "The Finance Minister."
      },
      {
        "t": "RBI",
        "q": "RBI’s recent surplus transfer to the Government was:",
        "o": [
          "₹1.09 lakh crore",
          "₹2.05 lakh crore",
          "₹2.86 lakh crore",
          "₹2.25 lakh crore"
        ],
        "a": 2,
        "e": "₹2.86 lakh crore."
      }
    ]
  },
  {
    "id": "upd5",
    "group": "updates",
    "name": "Banking Updates · Set 5",
    "sub": "Jun–Aug 2026 · RBI circulars, schemes, payments, insurance",
    "qs": [
      {
        "t": "RRBs",
        "q": "The implementation period of DFS’s Viability Plan 2.0 for Regional Rural Banks is:",
        "o": [
          "FY24–FY27",
          "FY26–FY30",
          "FY26–FY29",
          "FY26–FY28"
        ],
        "a": 3,
        "e": "FY 2026 to FY 2028."
      },
      {
        "t": "Agriculture",
        "q": "The Fair and Remunerative Price of sugarcane for 2026-27 (at 10.25% recovery) is:",
        "o": [
          "₹400/quintal",
          "₹395/quintal",
          "₹375/quintal",
          "₹365/quintal"
        ],
        "a": 3,
        "e": "₹365 per quintal."
      },
      {
        "t": "Public Finance",
        "q": "Government health expenditure rose from 1.15% of GDP in 2013-14 to what in 2022-23?",
        "o": [
          "1.52%",
          "1.43%",
          "1.35%",
          "1.65%"
        ],
        "a": 1,
        "e": "1.43% of GDP."
      },
      {
        "t": "Customs",
        "q": "From 13 May 2026, the effective import duty on gold and silver was raised from 6% to:",
        "o": [
          "8%",
          "10%",
          "15%",
          "20%"
        ],
        "a": 2,
        "e": "15%: 10% basic customs duty plus 5% AIDC, to curb imports and protect forex reserves."
      },
      {
        "t": "KCC 2026",
        "q": "Under the revised KCC scheme 2026, crop seasons are standardised at:",
        "o": [
          "12 / 24 months",
          "12 / 18 months (short / long duration)",
          "6 / 18 months",
          "12 / 21 months"
        ],
        "a": 1,
        "e": "12 months for short-duration and 18 months for long-duration crops."
      },
      {
        "t": "KCC 2026",
        "q": "The maximum validity of a KCC under the 2026 scheme is:",
        "o": [
          "4 years",
          "5 years",
          "6 years",
          "7 years"
        ],
        "a": 2,
        "e": "6 years."
      },
      {
        "t": "KCC 2026",
        "q": "A Flexi KCC for marginal farmers, assessed without reference to land value, ranges from:",
        "o": [
          "₹10,000–₹1,00,000",
          "₹50,000–₹1,00,000",
          "₹10,000–₹50,000",
          "₹50,000–₹2,00,000"
        ],
        "a": 2,
        "e": "₹10,000 to ₹50,000."
      },
      {
        "t": "KCC 2026",
        "q": "Collateral-free KCC limit, and the limit with a recovery tie-up, are:",
        "o": [
          "₹1.6 lakh, ₹3 lakh",
          "₹1.6 lakh, ₹2 lakh",
          "₹2 lakh, ₹3 lakh",
          "₹2 lakh, ₹5 lakh"
        ],
        "a": 2,
        "e": "₹2 lakh, rising to ₹3 lakh with a tie-up for recovery."
      },
      {
        "t": "KCC 2026",
        "q": "Banks report KCC loans sanctioned to RBI:",
        "o": [
          "Monthly",
          "Quarterly",
          "Half-yearly",
          "Yearly"
        ],
        "a": 1,
        "e": "Quarterly."
      },
      {
        "t": "Startups",
        "q": "The turnover ceiling for recognition as a startup was raised to:",
        "o": [
          "₹100 crore",
          "₹150 crore",
          "₹200 crore",
          "₹300 crore"
        ],
        "a": 2,
        "e": "₹200 crore."
      },
      {
        "t": "CGSMFI 2.0",
        "q": "Under CGSMFI 2.0, a medium NBFC-MFI has AUM of:",
        "o": [
          "₹500 cr–₹1,000 cr",
          "₹1,000 cr–₹2,000 cr",
          "₹500 cr to below ₹2,000 cr",
          "₹1,000 cr–₹2,500 cr"
        ],
        "a": 2,
        "e": "₹500 crore to below ₹2,000 crore, with 75% guarantee cover. Small MFIs get 80% and large ones 70%."
      },
      {
        "t": "TReDS",
        "q": "An entity setting up a TReDS platform needs RBI authorisation and minimum net worth of:",
        "o": [
          "₹50 crore",
          "₹10 crore",
          "₹100 crore",
          "₹25 crore"
        ],
        "a": 3,
        "e": "₹25 crore."
      },
      {
        "t": "Taxation",
        "q": "The tax rate on FPIs’ interest and capital gains from G-Secs was cut to:",
        "o": [
          "5%",
          "3%",
          "2%",
          "0%"
        ],
        "a": 3,
        "e": "Nil, for the specified income."
      },
      {
        "t": "REITs/InvITs",
        "q": "Aggregate bank exposure to a REIT/InvIT (with its SPVs) cannot exceed what share of its asset value?",
        "o": [
          "74%",
          "51%",
          "49%",
          "20%"
        ],
        "a": 2,
        "e": "49%."
      },
      {
        "t": "REITs/InvITs",
        "q": "REIT exposures as commercial real estate carry a risk weight of ___, or ___ if they are capital-market exposures:",
        "o": [
          "100%, 125%",
          "75%, 100%",
          "100%, 150%",
          "75%, 150%"
        ],
        "a": 0,
        "e": "100% as CRE, 125% as capital-market exposure."
      },
      {
        "t": "TReDS",
        "q": "Under the credit guarantee scheme for TReDS, maximum exposure per MSE buyer and per MSE seller is:",
        "o": [
          "₹2 cr, ₹1 cr",
          "₹5 cr, ₹2 cr",
          "₹10 cr, ₹2 cr",
          "₹10 cr, ₹1 cr"
        ],
        "a": 2,
        "e": "₹10 crore per buyer, ₹2 crore per seller."
      },
      {
        "t": "Customer Protection",
        "q": "Banks must send instant SMS alerts for electronic banking transactions above:",
        "o": [
          "₹5,000",
          "₹2,000",
          "₹1,000",
          "₹500"
        ],
        "a": 3,
        "e": "₹500."
      },
      {
        "t": "UPI International",
        "q": "NPCI linked UPI with Bakong’s KHQR, the QR system of:",
        "o": [
          "UK",
          "South Africa",
          "France",
          "Cambodia"
        ],
        "a": 3,
        "e": "Cambodia."
      },
      {
        "t": "Remittances",
        "q": "India launched a peer-to-peer cross-border remittance link with:",
        "o": [
          "Nepal",
          "Bangladesh",
          "USA",
          "Japan"
        ],
        "a": 0,
        "e": "Nepal."
      },
      {
        "t": "FATF",
        "q": "Who became FATF Vice-President, the first time India has held the post?",
        "o": [
          "Vivek Aggarwal",
          "Nagaraj T",
          "Amitabh Kant",
          "Suman Bery"
        ],
        "a": 0,
        "e": "Vivek Aggarwal."
      },
      {
        "t": "RBI",
        "q": "RBI’s physical gold stock at the end of May 2026 was:",
        "o": [
          "880.52 tonnes",
          "635.42 tonnes",
          "745.12 tonnes",
          "550.25 tonnes"
        ],
        "a": 0,
        "e": "880.52 tonnes."
      },
      {
        "t": "Account Aggregators",
        "q": "The Self-Regulatory Organisation recognised for Account Aggregators is:",
        "o": [
          "Unnati",
          "Share Finserve",
          "Sahamati",
          "CRED"
        ],
        "a": 2,
        "e": "Sahamati."
      },
      {
        "t": "Statistics",
        "q": "The base year of the Wholesale Price Index was revised to:",
        "o": [
          "2021-22",
          "2020-21",
          "2022-23",
          "2024-25"
        ],
        "a": 2,
        "e": "2022-23, matching the new GDP base year."
      },
      {
        "t": "Governance",
        "q": "Under RBI directions, ultimate responsibility for a bank’s strategy and risk governance rests with:",
        "o": [
          "Chairman",
          "Board of Directors",
          "MD & CEO",
          "Executive Director"
        ],
        "a": 1,
        "e": "The Board. Management executes within the Board-approved framework."
      },
      {
        "t": "Statistics",
        "q": "The revised base year of the Index of Core Industries is:",
        "o": [
          "2020-21",
          "2022-23",
          "2023-24",
          "2024-25"
        ],
        "a": 1,
        "e": "2022-23."
      }
    ]
  },
  {
    "id": "upd6",
    "group": "updates",
    "name": "Banking Updates · Set 6",
    "sub": "Aug–Dec 2026 · RBI circulars, schemes, payments, insurance",
    "qs": [
      {
        "t": "Infra Finance",
        "q": "For PPP infrastructure projects, at least what share of land must be available before a bank disburses?",
        "o": [
          "25%",
          "50%",
          "60%",
          "75%"
        ],
        "a": 1,
        "e": "50%."
      },
      {
        "t": "Recovery",
        "q": "A bank must dispose of a \"Specified Non-Financial Asset\" acquired in satisfaction of claims within:",
        "o": [
          "5 years",
          "10 years",
          "7 years",
          "15 years"
        ],
        "a": 2,
        "e": "7 years."
      },
      {
        "t": "Customer Protection",
        "q": "For a third-party breach, a customer has zero liability if the unauthorised electronic transaction is reported within:",
        "o": [
          "21 days",
          "5 calendar days",
          "5 working days",
          "7 calendar days"
        ],
        "a": 1,
        "e": "5 calendar days."
      },
      {
        "t": "Deposits",
        "q": "Banks must publish bulk deposit rates on their website daily at:",
        "o": [
          "9:00 AM",
          "9:15 AM",
          "9:30 AM",
          "10:00 AM"
        ],
        "a": 3,
        "e": "10:00 AM, with 10 minutes’ grace."
      },
      {
        "t": "Financial Inclusion",
        "q": "RBI’s Financial Inclusion Index for March 2026 was:",
        "o": [
          "67.0",
          "68.0",
          "70.0",
          "74.0"
        ],
        "a": 2,
        "e": "70.0. It measures access, usage and quality."
      },
      {
        "t": "FATF",
        "q": "FATF is headquartered in:",
        "o": [
          "Paris",
          "Geneva",
          "New York",
          "Kathmandu"
        ],
        "a": 0,
        "e": "Paris."
      },
      {
        "t": "Agriculture",
        "q": "PM-KISAN was continued with a ₹3.15 lakh crore outlay for:",
        "o": [
          "2026-27 to 2030-31",
          "2026-27 to 2029-30",
          "2026-27 to 2028-29",
          "2026-27 to 2031-32"
        ],
        "a": 0,
        "e": "2026-27 to 2030-31."
      },
      {
        "t": "UPI International",
        "q": "UPI was integrated with \"Favara\", the fast payment system of:",
        "o": [
          "UAE",
          "South Africa",
          "Maldives",
          "Myanmar"
        ],
        "a": 2,
        "e": "Maldives."
      },
      {
        "t": "Pensions",
        "q": "The minimum initial and annual contribution under NPS Vatsalya is:",
        "o": [
          "₹1,000",
          "₹500",
          "₹250",
          "₹100"
        ],
        "a": 2,
        "e": "₹250."
      },
      {
        "t": "UPI",
        "q": "NPCI’s proposed framework for one-click checkout by saving a preferred UPI app or ID with merchants is:",
        "o": [
          "UPI Chalega",
          "UPI Tez",
          "UPI Direct",
          "UPI Meta"
        ],
        "a": 3,
        "e": "UPI Meta."
      },
      {
        "t": "KYC",
        "q": "The version of the Central KYC system CERSAI planned to launch from 1 August 2026 is:",
        "o": [
          "CKYC 1.0",
          "CKYC 2.0",
          "CKYC 3.0",
          "CKYC 4.0"
        ],
        "a": 1,
        "e": "CKYC 2.0."
      },
      {
        "t": "Basel III",
        "q": "Market discipline through disclosure of key risk metrics is the core of:",
        "o": [
          "Pillar 1",
          "Pillar 2",
          "Pillar 3",
          "Pillar 4"
        ],
        "a": 2,
        "e": "Pillar 3. Pillar 1 is minimum capital and Pillar 2 supervisory review."
      },
      {
        "t": "Global",
        "q": "Which country most recently exited OPEC?",
        "o": [
          "Angola",
          "Qatar",
          "UAE",
          "Ecuador"
        ],
        "a": 2,
        "e": "UAE. Angola left in 2024 and Qatar in 2019."
      },
      {
        "t": "Forex",
        "q": "The FX Global Code is mainly:",
        "o": [
          "A regulation of exchange rates",
          "Global principles of good practice for the FX market",
          "A method for official exchange rates",
          "Accounting standards for foreign currency"
        ],
        "a": 1,
        "e": "A voluntary code of good practice for wholesale FX markets. It does not set rates."
      },
      {
        "t": "Monetary Policy",
        "q": "In October 2026, the MPC began a tightening cycle by raising the repo rate by:",
        "o": [
          "25 bps to 5.50%",
          "50 bps to 5.75%",
          "25 bps to 5.25%",
          "35 bps to 5.60%"
        ],
        "a": 0,
        "e": "25 bps to 5.50%, the first hike since February 2023. December added 50 bps more, to 6.00%."
      },
      {
        "t": "Monetary Policy",
        "q": "The next MPC meeting after December 2026 is scheduled for:",
        "o": [
          "6–8 January 2027",
          "3–5 February 2027",
          "3–5 March 2027",
          "7–9 April 2027"
        ],
        "a": 1,
        "e": "3–5 February 2027."
      },
      {
        "t": "FPI/NRI",
        "q": "Alongside the December 2026 policy, RBI allowed NRIs and OCIs to invest in:",
        "o": [
          "Only G-Secs up to 5%",
          "All corporate debt securities without investment limits",
          "Unlisted equity only",
          "Only bank deposits"
        ],
        "a": 1,
        "e": "All corporate debt securities, with no investment limits."
      },
      {
        "t": "Bank Funding",
        "q": "RBI’s December 2026 regulatory statement announced a framework for:",
        "o": [
          "Bank mergers",
          "Issuance of bonds by banks",
          "Closing payments banks",
          "Abolishing SLR"
        ],
        "a": 1,
        "e": "Issuance of bonds by banks, including infrastructure and affordable housing bonds, to diversify funding."
      },
      {
        "t": "Economy",
        "q": "In Q2 FY27, India’s nominal GDP grew by:",
        "o": [
          "8.4%",
          "10.0%",
          "11.4%",
          "12.5%"
        ],
        "a": 3,
        "e": "12.5%, a series high, against 7.9% real growth."
      },
      {
        "t": "Economy",
        "q": "The first inflation reading on the new CPI series (base 2024), for January 2026, was:",
        "o": [
          "1.33%",
          "2.75%",
          "4.0%",
          "5.1%"
        ],
        "a": 1,
        "e": "2.75%. The old 2012-base series showed 1.33% in December 2025."
      },
      {
        "t": "Customs",
        "q": "The 15% effective duty on gold from May 2026 is made up of:",
        "o": [
          "15% basic customs duty",
          "10% basic customs duty + 5% AIDC",
          "5% BCD + 10% AIDC",
          "12% BCD + 3% cess"
        ],
        "a": 1,
        "e": "BCD went from 5% to 10% and AIDC from 1% to 5%."
      },
      {
        "t": "MSME",
        "q": "Under RBI’s 2026 MSME directions, banks may waive collateral for MSE units with a good track record up to:",
        "o": [
          "₹20 lakh",
          "₹25 lakh",
          "₹50 lakh",
          "₹1 crore"
        ],
        "a": 1,
        "e": "Up to ₹25 lakh under internal policy, above the mandatory ₹20 lakh."
      },
      {
        "t": "MSME",
        "q": "Collateral-free loans up to ₹20 lakh also apply to all units financed under:",
        "o": [
          "PMEGP (administered by KVIC)",
          "Stand-Up India only",
          "PM Vishwakarma only",
          "MUDRA Tarun only"
        ],
        "a": 0,
        "e": "All PMEGP units. Gold or silver pledged voluntarily within the limit is not a violation."
      },
      {
        "t": "Income-tax Act 2025",
        "q": "The Income-tax Act, 2025 received Presidential assent on:",
        "o": [
          "1 February 2025",
          "21 August 2025",
          "1 April 2026",
          "15 August 2025"
        ],
        "a": 1,
        "e": "21 August 2025. It came into force on 1 April 2026."
      },
      {
        "t": "Ombudsman",
        "q": "Before approaching the RBI Ombudsman, a customer must first complain to the bank and wait for a reply for up to:",
        "o": [
          "7 days",
          "15 days",
          "30 days",
          "60 days"
        ],
        "a": 2,
        "e": "30 days. If there is no reply, or the reply is unsatisfactory, the customer can go to the Ombudsman."
      }
    ]
  }
];
