// Bank promotion exam practice questions (Scale I-VI + Budget & Economy).
// Compiled 18 Dec 2026 from RBI publications, Union Budget 2026-27 documents,
// 16th Finance Commission report and MoSPI data. Current-affairs items
// (tag "Current Affairs" / "Budget 2026-27") need refreshing after each MPC
// meeting and Budget; next MPC: 3-5 Feb 2027, next Budget: 1 Feb 2027.

export type QuizQuestion = { t: string; q: string; o: string[]; a: number; e: string };
export type QuizLevel = { id: string; name: string; sub: string; qs: QuizQuestion[] };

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
        "q": "Banks must not take collateral for loans to Micro and Small Enterprises up to:",
        "o": [
          "₹2 lakh",
          "₹5 lakh",
          "₹10 lakh",
          "₹25 lakh"
        ],
        "a": 2,
        "e": "RBI mandates collateral-free loans to MSE units up to ₹10 lakh."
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
  }
];
