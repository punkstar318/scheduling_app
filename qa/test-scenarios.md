# Scheduling App — Test Scenarios

These are feature-level scenarios. They are intentionally not yet detailed step-by-step test cases.

| Scenario ID | Feature | Scenario | Expected result | Priority |
|---|---|---|---|---|
| SCN-001 | Initialization | Open app with no saved events | Current month loads; today selected; zero counts and empty state shown | P0 |
| SCN-002 | Initialization | Open app with valid saved events | Events load and render in the correct dates/times | P0 |
| SCN-003 | Initialization | Open app with malformed JSON in storage | App handles invalid storage without crashing | P1 |
| SCN-004 | Create | Add event with valid date, time, and title | Event appears and persists | P0 |
| SCN-005 | Create | Add several events on one date | All events appear in chronological order | P0 |
| SCN-006 | Create | Add event on a date other than today | Event is attached to the chosen date | P0 |
| SCN-007 | Create | Submit missing date, time, or title | Submission is blocked with useful feedback | P0 |
| SCN-008 | Create | Submit title containing leading/trailing spaces | Stored/displayed title is trimmed | P1 |
| SCN-009 | Create | Submit title at maximum permitted length | Valid title is accepted | P1 |
| SCN-010 | Create | Submit title beyond maximum length | Input/validation prevents invalid title | P1 |
| SCN-011 | Read | Select date containing events | Only that date's events appear | P0 |
| SCN-012 | Read | Select date with no events | Empty state appears | P1 |
| SCN-013 | Read | View a date with multiple events | Events are ordered earliest to latest | P0 |
| SCN-014 | Update | Edit title only | Same event is updated; no duplicate created | P0 |
| SCN-015 | Update | Change event date | Event moves to new date and indicators update | P0 |
| SCN-016 | Update | Change event time | Event order updates | P0 |
| SCN-017 | Update | Cancel edit | Original event remains unchanged | P1 |
| SCN-018 | Delete | Confirm event deletion | Event is removed from UI and storage | P0 |
| SCN-019 | Delete | Cancel deletion confirmation | Event remains unchanged | P1 |
| SCN-020 | Navigation | Navigate to previous month | Correct month and date grid display | P1 |
| SCN-021 | Navigation | Navigate to next month | Correct month and date grid display | P1 |
| SCN-022 | Navigation | Navigate across December/January | Year changes correctly | P1 |
| SCN-023 | Navigation | Select Today | Current local date and month are selected | P1 |
| SCN-024 | Calendar | Inspect month requiring six calendar rows | All dates are displayed without omission | P1 |
| SCN-025 | Calendar | Inspect leading/trailing dates from adjacent months | Dates are styled as outside the current month and remain selectable | P2 |
| SCN-026 | Indicators | Add events to a calendar date | Date shows event dots/count accurately | P1 |
| SCN-027 | Dashboard | Add/delete today's event | Today's count updates accurately | P1 |
| SCN-028 | Dashboard | Add/delete future event | Upcoming count updates accurately | P1 |
| SCN-029 | Dashboard | Add/delete any event | Total count updates accurately | P1 |
| SCN-030 | Persistence | Refresh after adding event | Event remains | P0 |
| SCN-031 | Persistence | Refresh after editing event | Updated values remain | P0 |
| SCN-032 | Persistence | Refresh after deleting event | Deleted event remains absent | P0 |
| SCN-033 | Persistence | Simulate localStorage write failure | User receives feedback; in-memory state does not falsely imply successful persistence | P1 |
| SCN-034 | Security | Enter HTML/script-like text as title | Input is displayed as text, not executed as markup/script | P1 |
| SCN-035 | Accessibility | Navigate form and calendar with keyboard | Controls are reachable and focus is visible | P1 |
| SCN-036 | Accessibility | Inspect accessible names and selected state | Controls have meaningful names and selected date is exposed | P1 |
| SCN-037 | Responsive | Use app at mobile viewport | No unusable overlap or clipped controls | P1 |
| SCN-038 | Responsive | Zoom/reflow to 200% | Content remains usable without loss of functionality | P2 |
| SCN-039 | Data integrity | Load array containing valid and invalid records | Valid records load; invalid records are handled consistently | P1 |
| SCN-040 | Data integrity | Attempt duplicate date/time entries | Behavior matches the agreed product rule | P2 |

## Notes

- P0: critical core workflow or data integrity.
- P1: important functionality or quality requirement.
- P2: lower-risk boundary or usability coverage.
- Scenario IDs should remain stable when detailed test cases are created.
- Some scenarios require product decisions, especially duplicate event handling and treatment of malformed saved records.
