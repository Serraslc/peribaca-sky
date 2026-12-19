# Peribaca Sky — The Gusty Morning

SENG 440 · CO4 · Eylül Turunç and Serra Selci

Open index.html in a current browser with content.js in the same folder. No server or installation is required. The GitHub Pages address is https://serraslc.github.io/peribaca-sky/ . Check the deployed version before a pilot.

## Learner journey

Allow 10 minutes for the built-in pre-test, 30–45 minutes for the three mornings, briefing and transfer case, and 10 minutes for the built-in post-test. After the pre-test, a learner guide (about 10 minutes, 8 short steps with a practice round) explains the purpose, the learning outcomes, TMMi basics, the three mornings, key terms and how to play. It comes after the pre-test so that the pre-test measures prior knowledge. During the game the Guide button in the header reopens it on the Key terms step; it is hidden during both tests. Administer each test once. Both use Eylül’s eight questions. Options are shuffled independently and remain stable on refresh. Q8 contributes to LO1 and LO3 and is counted once in the total.

Choose one rating and one strongest source. Confirm locks the answer. Read the feedback and use Next when it becomes active. E1–E3 support T1–T2, E4–E6 support T3–T5, E7–E9 support T6–T9. The briefing introduces E10. Score all four transfer parts before the post-test.

Only a correct rating with the key source earns a full match. Risk starts at 30. A full match subtracts 10, a correct rating with the wrong source adds 5, an underrating adds 10 and an overrating adds 20. Overrating T6 raises risk to at least 70. Bounds are 5–100. Orange starts at 45 and red at 70.

## Privacy and restart

The current tab uses sessionStorage for drafts, answers and scores. Use participant codes and fictional roles. Return to the same address in the same tab to resume. Private mode, blocked storage, clearing site data or closing the tab can lose progress. Print the report before Play again clears the checkpoint. Use a fresh tab for each participant.

## Maintenance

index.html handles rendering, storage and scoring. content.js holds evidence, expert keys and test choices in source order. Keys use zero-based indexes. When changing the test or state structure update the storage key and the corresponding instructor materials. Publish only the three project files. Keep the instructor key separate from participant materials.
