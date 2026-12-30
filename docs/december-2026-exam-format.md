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
- December 30: added 35 original CCAR-P diagnostic scenario questions, bringing the bank to 93 and
  every domain above its December practice target by count. The mock stays at 50 questions until an
  objective-gap review supports switching the format; item counts alone do not establish coverage.
  Sources, validated gap, and overlap are recorded in the
  [diagnostic gap analysis](ccar-p-diagnostic-gap-analysis.md).
- CCAR-F and CCDV-P are outside the December 7 update; their mocks did not change.

| CCAR-P domain | Bank | December practice target | Additional items needed |
| ------------- | ---: | -----------------------: | ----------------------: |
| D1            |   14 |                       13 |                       0 |
| D2            |   13 |                        9 |                       0 |
| D3            |   19 |                       15 |                       0 |
| D4            |   16 |                       12 |                       0 |
| D5            |   13 |                       11 |                       0 |
| D6            |   11 |                        5 |                       0 |
| D7            |    7 |                        5 |                       0 |
| Total         |   93 |                       70 |                       0 |
