# December 2026 Claude exam format audit

Reviewed December 9, 2026. The public Anthropic PDFs below were read for exam
format, objective headings, and domain weights (§§4–5). They do not establish
how often live exams reuse scenarios or whether pass rates have changed.

| Track  | Public exam guide                                                                                                                                                     | Local change                                                                 |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| CCAO-F | [December 7 PDF](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf)  | 50 → 70 questions; 100 → 120 minutes; six mapped mock domains                |
| CCDV-F | [December 7 PDF](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf)  | 53 → 70 questions; existing 120 minutes; December domain weights             |
| CCAR-P | [December 7 PDF](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946420/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf) | Disclose the 50-question practice format until the bank supports the new mix |

The guides specify scenario-based selection questions and tell candidates how
many responses to select. They weight the 60 **scored** official items;
Practice Lab uses the largest-remainder method (domain order breaks ties) to
approximate those proportions over **70** local items, all scored. This matches
pacing, not official scaling or per-competency coverage.

CCAO-F retains the legacy practice labels and all current question IDs. D1–D6
map by topic to the updated outline; legacy D7 stays in targeted practice.
CCDV-F has enough existing items per domain to run the new mix. For example,
the mock now draws seven evaluation/testing/debugging questions instead of one.
No questions were added or copied for this change. Existing sessions with stored
provenance retain their question list, deadline, and scoring snapshot. Legacy v2
sessions did not record a scoring revision; when imported, their snapshot uses
the current configuration, including the updated CCDV-F domain weights.

## Remaining gaps

- December 10: the [Developer skill crosswalk](../src/content/study/ccdv-f/00-navigation/exam-blueprint-and-coverage.md)
  maps the 24 current descriptions to the 25 July objectives and representative bank evidence.
  It identifies deeper scenario gaps without equating a matching domain with tested mastery.
  The existing eval workshop now contains a three-step original drill. The timed mock is unchanged.
- December 10: re-counted the local Architect bank on main and rechecked the December allocation.
  The table below counts items, not distinct assessed competencies. Keep the shorter mock until
  enough original items cover demonstrated objective gaps.
- CCAR-F and CCDV-P are outside the December 7 update; their mocks did not change.

| CCAR-P domain | Bank | December practice target | Additional items needed |
| ------------- | ---: | -----------------------: | ----------------------: |
| D1            |   10 |                       13 |                       3 |
| D2            |    8 |                        9 |                       1 |
| D3            |   11 |                       15 |                       4 |
| D4            |    9 |                       12 |                       3 |
| D5            |    8 |                       11 |                       3 |
| D6            |    8 |                        5 |                       0 |
| D7            |    4 |                        5 |                       1 |
| Total         |   58 |                       70 |                      15 |
