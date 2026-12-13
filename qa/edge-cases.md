# Scheduling App — Edge Cases and Negative Scenarios

This document identifies boundary conditions and failure states that should be covered during detailed test-case design.

## A. Form input and validation

| ID | Condition | Expected behavior / question |
|---|---|---|
| EDGE-001 | Submit with no date | Submission is blocked with clear feedback |
| EDGE-002 | Submit with no time | Submission is blocked with clear feedback |
| EDGE-003 | Submit with no title | Submission is blocked with clear feedback |
| EDGE-004 | Title contains only spaces | Trimmed value is rejected |
| EDGE-005 | Title contains leading/trailing spaces | Spaces are trimmed before saving |
| EDGE-006 | Title contains 100 characters | Accepted if 100 is the agreed maximum |
| EDGE-007 | Title contains 101 characters | Rejected or prevented by input limit |
| EDGE-008 | Title contains punctuation, emoji, or non-Latin characters | Text is preserved and displayed correctly |
| EDGE-009 | Title contains HTML tags or script-like text | Displayed as literal text; never executed |
| EDGE-010 | Invalid date string is supplied programmatically | Validation rejects it |
| EDGE-011 | Impossible date such as February 30 is supplied | Validation rejects it |
| EDGE-012 | Time is at 00:00 | Accepted and sorted as earliest time |
| EDGE-013 | Time is at 23:59 | Accepted and sorted as latest time |
| EDGE-014 | Invalid time such as 24:00 is supplied programmatically | Validation rejects it |
| EDGE-015 | User rapidly submits form more than once | No unintended duplicate records; confirm desired behavior |

## B. Calendar boundaries

| ID | Condition | Expected behavior / question |
|---|---|---|
| EDGE-016 | Month starts on Sunday | Calendar begins with the first day in the first column |
| EDGE-017 | Month starts on Saturday | Leading dates from prior month display correctly |
| EDGE-018 | Month requires six calendar rows | No dates are omitted |
| EDGE-019 | Navigate from December to January | Year increments correctly |
| EDGE-020 | Navigate from January to December | Year decrements correctly |
| EDGE-021 | February in leap year | February 29 is present |
| EDGE-022 | February in non-leap year | February 29 is absent |
| EDGE-023 | Select a date from adjacent month | Selected date and displayed schedule stay in sync |
| EDGE-024 | Browser local date differs from UTC date | Today is based on local date, consistently |
| EDGE-025 | Daylight-saving transition | Date and time values remain stable; no unintended date shift |

## C. Event management

| ID | Condition | Expected behavior / question |
|---|---|---|
| EDGE-026 | Two events have the same time and date | Both display; confirm whether this is allowed |
| EDGE-027 | Events have identical titles | Each remains independently editable/deletable by unique ID |
| EDGE-028 | Edit event and change its date | Event disappears from old date and appears on new date |
| EDGE-029 | Cancel edit after changing all fields | Original saved event remains unchanged |
| EDGE-030 | Delete the only event on a date | Empty state and calendar indicator update |
| EDGE-031 | Delete one of several events on a date | Other events remain |
| EDGE-032 | Edit/delete stale or unknown event ID | App handles missing record without crashing |
| EDGE-033 | Many events on one date | List remains usable and sorted |

## D. Persistence and storage

| ID | Condition | Expected behavior / question |
|---|---|---|
| EDGE-034 | localStorage key does not exist | App starts with empty event array |
| EDGE-035 | localStorage contains malformed JSON | App does not crash; recovery behavior is documented |
| EDGE-036 | localStorage contains valid JSON but not an array | App handles invalid structure safely |
| EDGE-037 | Array contains a mixture of valid and invalid events | Valid records load; invalid records are handled consistently |
| EDGE-038 | localStorage is unavailable or throws on read | App shows a recoverable state or clear message |
| EDGE-039 | localStorage write fails/quota exceeded | User is not told the change was saved |
| EDGE-040 | Refresh after add/edit/delete | Persisted state matches the last successful operation |
| EDGE-041 | Storage contains duplicate IDs | Data integrity behavior is defined and tested |
| EDGE-042 | Stored event has unknown extra properties | App handles it without breaking rendering |

## E. Accessibility and responsive behavior

| ID | Condition | Expected behavior / question |
|---|---|---|
| EDGE-043 | Keyboard-only navigation | All interactive controls can be reached and operated |
| EDGE-044 | Focus after selecting a calendar date | Focus behavior remains understandable and predictable |
| EDGE-045 | Screen reader announces feedback | Success/error messages are announced appropriately |
| EDGE-046 | Selected date state | Selected date is programmatically exposed |
| EDGE-047 | Browser zoom at 200% | No content or functionality is lost |
| EDGE-048 | Narrow mobile viewport | Controls remain visible and usable |
| EDGE-049 | Long event title | Text wraps without breaking card layout |
| EDGE-050 | Reduced-motion preference enabled | Nonessential motion is minimized |

## F. Product decisions needed

Before detailed test cases are finalized, confirm:
- Whether past events are allowed.
- Whether two events can share a date and time.
- Whether a title is limited to 100 characters.
- Whether the week begins on Sunday or Monday.
- Whether selecting an adjacent-month date should automatically change the displayed month.
- Whether storage corruption should silently discard invalid records or show a warning.
- Whether events should remain available only in the same browser/device.
