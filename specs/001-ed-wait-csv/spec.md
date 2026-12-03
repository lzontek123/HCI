# Feature specification — ED waiting-time indicator from CSV

- **Feature branch** `codex/spec-driven-development`
- **Created** 2026-12-03
- **Status** Draft for review

## User scenarios and testing

### Story 1 — Calculate the indicator from an import

As an emergency department manager, I want to load a synthetic operational CSV and see a waiting-time indicator for evening shifts, so I can check what the latest file shows.

1. Given a valid file with two evening ED shift medians of 40 and 80 minutes and a daytime ED shift median of 200 minutes, when I import it, I see **60 minutes across 2 evening shifts**.
2. Given a previous successful import, when I replace it with a file whose two evening ED shift medians are 20 and 30 minutes, I see **25 minutes across 2 evening shifts** with the new file name.

### Story 2 — Correct an import error

As an emergency department manager, I want to see what made an import unusable, so I can fix the file and try again.

1. Given a previous successful import, when I replace it with a file missing `median_wait_minutes`, the screen names the missing column and clears the previous result.
2. Given a header-only file or a file with no evening ED shifts, the screen explains that there are no eligible rows and displays an empty result.
3. Given an evening ED row with a blank, nonnumeric or negative wait value, the screen identifies the offending row and displays an empty result.

## Requirements

- **FR-001** The Data Health screen accepts the synthetic operational CSV locally and checks for `area`, `shift` and `median_wait_minutes`. It accepts extra columns and any column order.
- **FR-002** Only rows with `area` equal to `ED` and `shift` equal to `evening` contribute. Eligible rows must have finite, nonnegative minute values. Accept zero as a valid value.
- **FR-003** Display the median of the eligible shift-level medians. For an even number of eligible shifts, take the mean of the two middle values. Label the result **Median of evening ED shift wait medians** and show the unit, count and source file name.
- **FR-004** Each import replaces the previous result. If required headers or eligible rows are missing, or an eligible value is invalid, report the reason and leave the result empty. A corrected file can be imported immediately.
- **FR-005** Processing takes place in the browser. Existing demo panels continue showing their preloaded examples. Global Index export belongs to a subsequent feature.

## Success criteria

- **SC-001** The example imports produce 60 minutes and 25 minutes respectively, each from two evening shifts.
- **SC-002** The three error scenarios show the reason and clear any previous value.
- **SC-003** The original synthetic operational CSV from the repo's generator imports successfully.

## Assumptions

- Each eligible row in the generator output represents one shift. The proposed metric describes a typical evening shift using already aggregated data. A patient-level median would require a different source dataset and definition.
- This specification covers the waiting-time calculation in the Intelligence Platform prototype. Comparing several signal sources and exporting a benchmarkable measure are later features.
