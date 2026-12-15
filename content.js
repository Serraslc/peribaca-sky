/*
  PERIBACA SKY – CONTENT FILE
  ---------------------------
  All learner-facing text lives here. The app (index.html) only reads this file.
  K1 + K2: Serra · K3 + transfer task: Eylül

  Rating codes:  "F" = Fully achieved, "P" = Partially achieved, "N" = Not achieved
  why          = rationale (always shown)
  misconception = feedback when the learner over-rates (names the misconception)
  under        = feedback when the learner under-rates
  practice     = what the expected Level 2 practice looks like (always shown)
  tmmiRef      = TMMi v2.0 goal, practices and page numbers (checked by Eylül against the v2.0 PDF)
*/

const CONTENT = {
  title: "Peribaca Sky: The Gusty Morning",
  subtitle: "A TMMi Level 2 assessment game",

  intro: [
    "Peribaca Sky is a hot-air balloon company in Cappadocia with 40 balloons and 6 launch sites. Every morning at 05:00, its mobile app GökKarar reads the wind sensors at each launch site and tells the pilots \"fly\" or \"don't fly\".",
    "On 14 March, a few days after the GökKarar v3.4 release, the average wind was 11 km/h but the gusts reached 24 km/h. The app told 12 balloons to fly. Pilot Deniz Aksoy saw the flags snapping and cancelled all 12 flights at 05:40. Nobody was hurt.",
    "You are the outside test lead the company hired after the incident. Over three mornings you will look at the evidence and decide how well Peribaca Sky's testing meets TMMi Level 2. At the end, you will see how your ratings explain what went wrong."
  ],

  // Eylül's source order. Each row holds outcomes, question, choices and key.
  checks: [
    [[1], "A test policy approved by management two years ago sits in a shared folder. Two of five teams have read it. How would you rate \"Establish a test policy\"?", ["Fully achieved", "Partially achieved", "Not achieved", "It cannot be rated without a test strategy"], 1],
    [[1], "Which is the strongest evidence that a test policy is actually in use across the organization?", ["A signed policy document exists", "The test team says it follows the policy", "Test plans of all teams refer to the policy's test goals, and new staff are briefed on it", "The policy is long and detailed"], 2],
    [[1], "A weekly report says only \"96% of tests passed\". What is missing for monitoring product quality?", ["Open defects by severity and coverage of product risks, compared with exit criteria", "The number of testers on the team", "How fast the tests ran", "Nothing: a 96% pass rate shows the product is good"], 0],
    [[2], "A signed test plan's risk table does not list the risk that later causes a failure in production. Which practice failed?", ["Managing test incidents to closure", "The test environment intake test", "Distributing the test policy", "The product risk assessment in test planning"], 3],
    [[3], "After an incident, a meeting agrees to \"improve sensor tests\". What turns this into a managed corrective action at TMMi level 2?", ["Writing it in the meeting minutes", "Giving it an owner and a due date, and tracking it until closure", "Emailing it to all developers", "Adding it to the backlog with no priority"], 1],
    [[2], "The rule is \"stop when gusts are 20 km/h or more\". Using boundary value analysis, which gust values should be tested?", ["5, 10 and 15 km/h", "0 and 40 km/h", "19, 20 and 21 km/h", "Only 20 km/h"], 2],
    [[2], "The test environment uses a mock that always returns the same calm wind reading. What is the main problem from a TMMi Test Environment view?", ["The environment was not built from requirements based on stakeholder needs, and no intake test checked that it can produce the needed conditions", "The mock is too slow", "Tests should run directly in production instead", "More test cases are needed instead"], 0],
    [[1, 3], "A developer fixes a bug and closes it a minute later, with no retest and no triage decision. How would you rate \"Manage test incidents to closure\"?", ["Fully achieved, because the bug is closed", "Not achieved, because the bug should never have happened", "Fully achieved, because the developer knows the code best", "Partially achieved: the bug was logged and fixed, but closure needs a decision and a retest"], 3]
  ],

  rules: [
    "Average wind of 15 km/h or more, or gusts of 20 km/h or more, means \"don't fly\".",
    "Each morning you open an evidence pack and rate TMMi goals as Fully, Partially or Not achieved.",
    "Before a rating is accepted, select the strongest supporting item. Only a matching rating with the right evidence lowers risk.",
    "Watch the wind-risk gauge: over-rating a weak practice pushes it toward red."
  ],

  ratingScaleNote: "We use a simplified scale (Fully / Partially / Not achieved) instead of TMMi's four-level N/P/L/F scale. \"Fully\" means every practice of the goal is in place and you can see it in the evidence.",

  /* ---------- EVIDENCE ITEMS ---------- */
  evidence: {
    E1: { unit: "K1", type: "Email", title: "Founder's email",
      body:
`From: Kerem Aydos (Founder & CEO)
To: You
Date: 15 March
Subject: Welcome + some background

Hi,

Welcome on board. Before you start digging, I want to be clear about one thing: we already have a test policy. Defne wrote it back in 2024 and I approved it myself. It is on Confluence.

Everybody here knows that safety comes first. I honestly think the problem was one bad line of code in v3.4, not our process. But I'd like an outside opinion, which is why you are here.

Onur's mobile team and Defne can give you whatever you need.

Kerem` },

    E2: { unit: "K1", type: "Document", title: "Test policy page (Confluence)",
      body:
`PERIBACA SKY TEST POLICY
Space: Defne Yalçın (personal space)
Created: 3 March 2024 by Defne Yalçın
Last edited: 3 March 2024
Page views: 4

1. Test goals
 - No change to the fly / don't-fly decision reaches the pilots without being tested.
 - Safety-relevant functions are tested at their limits and with realistic sensor data.

2. What testing means for us
 Testing is done by every team, not only at the end. Results are reported before each release.

3. Test process (summary)
 Plan → design → execute → report. Details are in the Test Strategy.

Approved by: Kerem Aydos, 5 March 2024 ✓

Shared with: (empty)
Comments: none` },

    E3: { unit: "K1", type: "Document", title: "Test strategy + release checklists",
      body:
`TEST STRATEGY v1.1 (excerpt)
Owner: Defne Yalçın · Sent by email to: Web team (April 2024)

§4 Safety-relevant functions (fly decision)
 - System tests use boundary values around every wind and gust limit.
 - Regression on the test environment with recorded sensor data from the launch sites.
 - Test lead signs off before release.

------------------------------------------------
WEB TEAM – release checklist v2.7 (February)
 ☑ Unit tests green
 ☑ Regression on test environment (Test Strategy §4)
 ☑ Test lead sign-off

------------------------------------------------
GÖKKARAR MOBILE – release checklist v3.4 (March)
Team lead: Onur Baysal (mobile team, hired last year)
 ☑ Unit tests green
 ☑ Smoke test on my own phone
 ☑ Build signed
 ☑ Store screenshots updated` },

    E4: { unit: "K2", type: "Document", title: "Signed test plan (risk table)",
      body:
`TEST PLAN – GökKarar v3.4
Version 1.0 · Prepared by: Defne Yalçın
Approved: Kerem Aydos, 25 February ✍

Scope: new rules module for the fly / don't-fly decision, new home screen.

Product risks
(Prepared by the test lead alone, copied from the v3.3 risk list.)

 ID  Risk                                     Likelihood  Impact
 R1  Login fails after update                  Medium      Low
 R2  Launch-site map does not load             Medium      Medium
 R3  Push notification is late                 Medium      High
 R4  Home screen text overlaps on small phones High        Low

Test focus: R3 and R2 get the most test cases.` },

    E5: { unit: "K2", type: "Report", title: "Weekly test status report",
      body:
`WEEKLY TEST STATUS – GökKarar v3.4 – Week 10 (6 March)
Prepared by: Defne Yalçın

Test cases planned:    140
Test cases executed:   140 (100%)
Passed:                134 (96%)
Deferred:              6 (UI text)

Overall status:  GREEN ✅
Recommendation:  Release on 10 March.

Open defects:    see Jira
Product risks:   –
Exit criteria:   –` },

    E6: { unit: "K2", type: "Meeting note", title: "Post-incident meeting note",
      body:
`POST-INCIDENT MEETING – 14 March, 16:00
Attendees: Kerem Aydos, Defne Yalçın, Onur Baysal, Deniz Aksoy (pilot)

What happened
 At 05:00 GökKarar said FLY with gusts of 24 km/h. Deniz cancelled 12 flights at 05:40.

Why
 Not clear. Onur thinks it is the new rules module.

Actions
 1. "Look at how we test the fly decision."    Owner: –   Due: –
 2. "Ask pilots to double-check the flags."     Owner: –   Due: –

------------------------------------------------
Agenda for the next weekly meeting (21 March), published 15 March:
 1. Summer season prices
 2. New balloon delivery
 3. Website photos` },

    E7: { unit: "K3", type: "Spreadsheet", title: "Test case list (excerpt)",
      body:
`Exported from the test management tool by the mobile team lead, 2 March.
Release: GökKarar v3.4

 ID      Title                          Wind  Gust  Expected      Result
 TC-041  Calm morning, all sites         5     –    Fly           Pass
 TC-042  Light wind, site 3             10     –    Fly           Pass
 TC-043  Moderate wind, site 5          12     –    Fly           Pass
 TC-044  Sensor offline                  –     –    Show warning  Pass
 TC-045  Decision screen loads < 2 s     8     –    Loads         Pass
 (wind and gust in km/h)

Total 140 test cases · 134 passed · 6 deferred (UI text)
Technique column: empty for all 140 cases.` },

    E8: { unit: "K3", type: "Wiki page", title: "Test environment note (TEST-ENV-02)",
      body:
`TEST-ENV-02 setup
Written by a mobile developer, 20 January. Reviewer: –
Requirements record: none. Setup chosen by the developer without input from pilots or operations.

The real sensor gateway cannot be reached from the test network, so TEST-ENV-02 uses the WindSim mock (v1.2). WindSim returns the same reading for all six sites every time: wind 8 km/h, gust field empty. This is enough to check that the decision screen works.

Setup takes 10 minutes, and since the mock always responds, no separate check is needed before a test run. If we need other values we can edit the JSON file by hand.` },

    E9: { unit: "K3", type: "Jira", title: "Jira bug GK-214 and its history",
      body:
`GK-214  Fly decision given while gusts above limit
Priority: High · Created 14 March, 08:10, by Operations

History
 14 Mar 08:10  Operations: Created. "App said fly at 05:00, gusts 24 km/h. Pilot cancelled."
 14 Mar 09:30  Mobile dev: Assigned to self. Status: In Progress
 14 Mar 15:05  Mobile dev: "Added gust check: if gust > 20 then don't fly." Status: Resolved
 14 Mar 15:06  Mobile dev: Status: Closed. "Fixed, closing."

Retest by: –
Linked test case: –
Triage / CCB decision: –` },

    E10: { unit: "All", type: "Interview", title: "Interview with pilot Deniz Aksoy",
      body:
`Interview with pilot Deniz Aksoy, 16 March, by the new test lead (you)

"At 05:00 the app said fly. At the launch site the flags were snapping and my handheld meter showed gusts of 24. I cancelled the 12 flights at 05:40.

Honestly, the app has never once told us 'don't fly' because of gusts. We thought it only looked at the average wind.

Nobody from the software side has ever asked us what conditions we fly in, or come to a launch site at 5 am. I'd be happy to show them."` }
  },

  /* ---------- MORNINGS AND RATING TASKS ---------- */
  mornings: [
    {
      id: 1, unit: "K1", title: "Morning 1: Is there really a policy?",
      story: "05:00, 15 March. Your first morning at Peribaca Sky. Kerem insists that the company already has a test policy and a strategy. Before you look at any test cases, find out whether testing is really guided at company level, or only on paper.",
      evidenceIds: ["E1", "E2", "E3"],
      tasks: [
        { id: "T1", processArea: "Test Policy and Strategy", goal: "Establish a test policy",
          question: "Kerem says \"we already have a test policy\". How well is this goal achieved at Peribaca Sky?",
          expert: "P", keyEvidence: ["E2"],
          why: "The policy has test goals and it was approved by management, so part of the goal is in place. But it lives in a personal Confluence space, it was never shared (\"Shared with\" is empty, 4 page views) and the mobile team that built GökKarar v3.4 has never seen it. A policy that the people doing the testing don't know cannot guide their work.",
          tmmiRef: "TMMi v2.0, 2.1 Test Policy and Strategy, G1 \"Establish a Test Policy\", p. 28. Practices: P1.1 Define test goals (p. 28), P1.2 Define test policy (p. 29), P1.3 Distribute the test policy to stakeholders (p. 29).",
          misconception: { label: "\"There is a document, so there is a policy.\"",
            text: "A written and even approved policy is not enough. TMMi also expects the policy to be distributed to the stakeholders so it can actually guide testing. Kerem's email is only a claim; the empty \"Shared with\" field and the 4 page views are the evidence." },
          under: "Not quite: test goals are defined and management approved the policy, so part of the goal is in place. What is missing is distribution to the teams.",
          practice: "The policy is moved to the company space, presented to all teams (including the mobile team), and new team members get it during onboarding. Team leads confirm that they have read it." },

        { id: "T2", processArea: "Test Policy and Strategy", goal: "Establish a test strategy",
          question: "The strategy says safety-relevant functions are tested at their limits with real sensor data. How well is this goal achieved?",
          expert: "P", keyEvidence: ["E3"],
          why: "A strategy exists and it is good: §4 asks for boundary values and recorded sensor data for the fly decision, and the web team uses it. But it was only sent to the web team, and the mobile team's checklist for the safety-relevant app has none of its steps. A strategy that reaches only one team is not a company-wide strategy.",
          tmmiRef: "TMMi v2.0, 2.1 Test Policy and Strategy, G2 \"Establish a Test Strategy\", p. 30. Practices: P2.1 Define test strategy (p. 30), P2.2 Distribute the test strategy to stakeholders (p. 31).",
          misconception: { label: "\"One team follows it, so the company does.\"",
            text: "The web team's checklist shows the strategy can work, but the GökKarar team never received it. At Level 2 the strategy has to reach every team it applies to, especially the team building the safety-relevant product." },
          under: "Not quite: the strategy is defined, it covers the fly decision well and one team uses it. The gap is that it was never distributed to the mobile team.",
          practice: "The strategy is sent to every team, the mobile release checklist includes §4 (boundary values, recorded sensor data, test lead sign-off), and the test lead checks it before each release." }
      ]
    },
    {
      id: 2, unit: "K2", title: "Morning 2: The plan and the numbers",
      story: "05:00, 16 March. The test plan for GökKarar v3.4 was signed by Kerem himself, and the weekly reports were all green. On paper the release looked safe. Today you check whether the plan looked at the right risks and whether anyone was watching the quality of the product.",
      evidenceIds: ["E4", "E5", "E6"],
      tasks: [
        { id: "T3", processArea: "Test Planning", goal: "Perform a product risk assessment",
          question: "The test plan is signed and has a risk table. How well is the product risk assessment done?",
          expert: "P", keyEvidence: ["E4"],
          why: "A risk table exists, so some risks were identified and analyzed. But it was copied from v3.3 and written by the test lead alone. The biggest change in this release, the new rules module that makes the fly decision, is not in the table, so a wrong \"fly\" was never listed as a risk. The pilots, who know what can go wrong, were never asked.",
          tmmiRef: "TMMi v2.0, 2.2 Test Planning, G1 \"Perform a Product Risk Assessment\", p. 34. Practices: P1.1 Identify product risks (p. 34), P1.2 Analyze product risks (p. 35).",
          misconception: { label: "\"Signed means applied.\"",
            text: "A signature proves that someone approved the document. It does not prove that the risk assessment was complete. Here the most important new risk (a wrong \"fly\" from the new rules module) is missing, so the signed plan gave everyone false confidence." },
          under: "Not quite: risks were identified and given a likelihood and impact, so the assessment was performed. It was incomplete because it was copied and done without stakeholders.",
          practice: "Before planning, the test lead runs a short risk session with Onur and a pilot. \"Wrong fly decision from the new rules module\" and \"gust value ignored\" become high-impact risks, and the fly-decision test cases are planned around them." },

        { id: "T4", processArea: "Test Monitoring and Control", goal: "Monitor product quality",
          question: "The weekly report says 96% passed and GREEN. How well is product quality being monitored?",
          expert: "N", keyEvidence: ["E5"],
          why: "The report only measures test progress: how many tests ran and how many passed. Open defects are \"see Jira\", product risks and exit criteria are empty. Nobody looked at whether the product was safe, only whether the planned tests were done. A pass rate is a progress number, not a quality number.",
          tmmiRef: "TMMi v2.0, 2.3 Test Monitoring and Control, G2 \"Monitor Product Quality\", pp. 48–49. Practices: P2.2 Monitor defects (p. 48), P2.3 Monitor product risks (p. 48), P2.4 Monitor exit criteria (p. 48), P2.5 Report and discuss product quality (p. 49).",
          misconception: { label: "\"Pass rate means quality.\"",
            text: "96% of the planned tests passed, but the planned tests never touched the gust risk. If the tests are wrong, a high pass rate says nothing about quality. TMMi keeps \"monitor test progress\" and \"monitor product quality\" as separate goals for this reason." },
          practice: "The weekly report shows open defects by severity, the status of each product risk (for example \"gust ignored: 0 of 6 tests run\") and whether the exit criteria are met. GREEN is only allowed when the high risks are covered." },

        { id: "T5", processArea: "Test Monitoring and Control", goal: "Manage corrective actions to closure",
          question: "After the incident, the team met and agreed on actions. How well are corrective actions managed?",
          expert: "N", keyEvidence: ["E6"],
          why: "The issue was discussed, but the cause was left as \"not clear\", the two actions are vague, and neither has an owner or a due date. In the next meeting's agenda the actions are not even there. Talking about a problem is not the same as analyzing it, taking an action and following it until it is closed.",
          tmmiRef: "TMMi v2.0, 2.3 Test Monitoring and Control, G3 \"Manage Corrective Actions to Closure\", p. 50. Practices: P3.1 Analyze issues (p. 50), P3.2 Take corrective action (p. 50), P3.3 Manage corrective action (p. 51).",
          misconception: { label: "\"Discussed means closed.\"",
            text: "A meeting note gives the feeling that something was done. Without an owner, a due date and follow-up, nobody is responsible and the action quietly disappears, which is exactly what the next agenda shows." },
          practice: "Each action has one owner and a due date, for example \"Add gust and limit-value tests to the fly-decision suite – Defne – 31 March\". The actions stay on the weekly agenda until they are checked and closed." }
      ]
    },
    {
      id: 3, unit: "K3", title: "Morning 3: The test team's own work",
      story: "05:00, 17 March. Today you open the test team's own work: what they tested, where they tested it, and how they handled the bug. Rate four goals.",
      evidenceIds: ["E7", "E8", "E9"],
      tasks: [
        { id: "T6", processArea: "Test Design and Execution", goal: "Perform test analysis and design",
          question: "There are 140 test cases and 134 passed. How well is test analysis and design done?",
          expert: "P", keyEvidence: ["E7"],
          why: "Test cases exist and are linked to the release, so some design was done. But no test design technique was used: the limit values for wind and gusts were never derived or tested (practice: identify and prioritize test cases).",
          tmmiRef: "TMMi v2.0, 2.4 Test Design and Execution, G1 \"Perform Test Analysis and Design\", p. 53. Practices: P1.2 Identify and prioritize test conditions (p. 53), P1.3 Identify and prioritize test cases (p. 54).",
          misconception: { label: "\"More test cases means better coverage.\"",
            text: "140 test cases, but all of them ask the same question: does a calm morning give 'fly'? Boundary value analysis on the 20 km/h gust limit would have produced 19, 20 and 21 km/h cases, and the bug would have been found. More test cases does not mean better coverage." },
          under: "Not quite: test cases were identified and traced to the release. What is missing is the use of design techniques, so the goal is partially achieved.",
          practice: "At Level 2, test cases come from techniques such as boundary value analysis, and they are prioritized by product risk. The gust limit would have been a top priority." },

        { id: "T7", processArea: "Test Design and Execution", goal: "Manage test incidents to closure",
          question: "GK-214 was fixed and closed on the same day. How well are test incidents managed to closure?",
          expert: "P", keyEvidence: ["E9"],
          why: "The incident was logged and fixed (practice: perform appropriate actions to close test incidents). There was no decision on its disposition, and it was closed by its own developer without a retest, so its status was not tracked to a real closure.",
          tmmiRef: "TMMi v2.0, 2.4 Test Design and Execution, G4 \"Manage Test Incidents to Closure\", p. 58. Practices: P4.1 Decide on disposition of incidents (p. 58), P4.2 Perform appropriate actions to close test incidents (p. 59), P4.3 Monitor and communicate the status of test incidents (p. 59).",
          misconception: { label: "\"Closed means managed.\"",
            text: "The status says Closed, but nobody checked the fix. A retest would have shown that the new check uses '> 20', so a 20 km/h gust still gives 'fly'. Closed does not mean managed." },
          under: "The bug was recorded and a fix was made, so part of the goal is in place. What is missing is a disposition decision and a retest before closure.",
          practice: "At Level 2, an incident is closed only after the fix is retested and the decision is recorded, usually by someone other than the developer." },

        { id: "T8", processArea: "Test Environment", goal: "Develop test environment requirements",
          question: "TEST-ENV-02 was set up and is used for every test run. How well were the test environment requirements developed?",
          expert: "N", keyEvidence: ["E8"],
          why: "No one gathered what the environment must provide (practice: elicit test environment and generic test data needs), and no requirements were written or analyzed. The pilots, who know the real conditions, were never asked.",
          tmmiRef: "TMMi v2.0, 2.5 Test Environment, G1 \"Develop Test Environment Requirements\", p. 61. Practices: P1.1 Elicit test environment and generic test data needs (p. 61), P1.2 Develop test environment and generic test data requirements (p. 61), P1.3 Analyze test environment and generic test data requirements (p. 62).",
          misconception: { label: "\"If the environment runs, it is good enough.\"",
            text: "There is a setup note, but it describes what was built, not what was needed. Nobody asked operations which wind and gust conditions the test environment must simulate. That is why gusts were missing from the start." },
          practice: "At Level 2, the environment starts from written requirements gathered from stakeholders, such as \"the simulator must send gust values from 0 to 40 km/h for each site\"." },

        { id: "T9", processArea: "Test Environment", goal: "Perform test environment implementation",
          question: "Look at how TEST-ENV-02 was built and checked. How well is the test environment implementation done?",
          expert: "P", keyEvidence: ["E8"],
          why: "The environment was implemented and runs, and it has generic test data. But the data is one fixed calm reading, and there is no evidence of a pre-cycle smoke test.",
          tmmiRef: "TMMi v2.0, 2.5 Test Environment, G2 \"Perform Test Environment Implementation\", p. 62. Practices: P2.1 Implement the test environment (p. 62), P2.2 Create generic test data (p. 63), P2.3 Specify test environment smoke test (p. 63), P2.4 Perform test environment smoke test (p. 63).",
          misconception: { label: "\"If the environment runs, it is good enough.\"",
            text: "The mock always responds, but that only proves it is running. An smoke test would have checked that it can produce the conditions the tests need, such as a gust above the limit. If the environment runs, that does not mean it is good enough." },
          under: "An environment exists and test runs use it, so the goal is partially achieved. The gaps are realistic test data and a smoke test.",
          practice: "At Level 2, an environment is checked with a smoke test before testing starts, and its test data covers the conditions that matter for the risks." }
      ]
    }
  ],

  /* ---------- FINAL BRIEFING (replay of the gusty morning) ---------- */
  briefing: {
    evidenceId: "E10",
    intro: "14 March, 05:00. Average wind 11 km/h, gusts 24 km/h. GökKarar v3.4 says FLY to 12 balloons. Read pilot Deniz Aksoy's account, then follow the chain of goals that let this happen.",
    chainNote: "No single bug caused the gusty morning. The policy and strategy never reached the mobile team, the risk assessment missed the new rules module, the reports watched progress instead of quality, the tests had no boundary values, and the environment could never send a gust. Even the fix was closed without a retest, and it still says \"fly\" at exactly 20 km/h. Every red link is a place where a Level 2 practice would have stopped the app."
  },

  /* ---------- TRANSFER TASK (owner: Eylül) ---------- */
  transfer: {
    title: "Transfer task: Zirvetaş Lift",
    intro: "Zirvetaş Lift (fictional) runs 8 ski lifts. Its app RüzgarStop stops a lift automatically when the wind at the top station is too strong. You have 5 minutes. Read the three evidence items, rate one goal for each, then write one corrective action with an owner and a due date.",
    evidence: [
      { title: "Intranet page \"Zirvetaş Testing Policy\"",
        body: "Approved by the CTO last October. The policy states test goals and was presented at the all-hands meeting. The read log shows all four internal teams opened it. The external contractor that builds the RüzgarStop module has no intranet account." },
      { title: "Weekly test report, week 6",
        body: "88% of planned tests executed against a 90% target.\nOpen defects: 3 high severity, all in wind-stop logic.\nCoverage of the top product risk \"sensor freezes at low temperature\": 2 of 5 tests run.\nExit criterion \"0 open high-severity defects\" is not yet met." },
      { title: "Test environment note",
        body: "Written with the lift operators. Requirements: replay real wind recordings from the last two winters, including three storms, for each top station. The environment was built and the recordings load. There is no record of a smoke test before the current test cycle." }
    ],
    items: [
      { unit: "K1", goal: "Test Policy and Strategy: Establish a test policy", evidence: 1, expert: "P",
        why: "The policy exists and was shared internally, but it was not distributed to all stakeholders: the contractor who builds the safety module never received it." },
      { unit: "K2", goal: "Test Monitoring and Control: Monitor product quality", evidence: 2, expert: "F",
        why: "The report tracks defects by severity, risk coverage and exit criteria, not only a pass rate." },
      { unit: "K3", goal: "Test Environment: Perform test environment implementation", evidence: 3, expert: "P",
        why: "The environment and realistic test data exist, but there is no evidence of a pre-cycle smoke test." }
    ],
    actionPrompt: "Write one corrective action, with an owner and a due date.",
    modelAction: "Test manager sends the policy to the contractor and gets written confirmation by 1 February; checked at the next test review.",
    rubric: [
      { part: "A. Rating 1 (policy)",            two: "Correct rating and a reason tied to the evidence", one: "Correct rating without a valid reason, or a neighbouring rating with a valid reason", zero: "Otherwise" },
      { part: "B. Rating 2 (product quality)",   two: "Correct rating and a reason tied to the evidence", one: "Correct rating without a valid reason, or a neighbouring rating with a valid reason", zero: "Otherwise" },
      { part: "C. Rating 3 (environment)",       two: "Correct rating and a reason tied to the evidence", one: "Correct rating without a valid reason, or a neighbouring rating with a valid reason", zero: "Otherwise" },
      { part: "D. Corrective action",            two: "Targets a real gap, names an owner and a due date, and says how closure is checked", one: "One of these is missing", zero: "Vague (\"improve testing\")" }
    ]
  }
};
