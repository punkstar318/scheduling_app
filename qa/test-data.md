# Scheduling App — Test Data

Use these records to create repeatable manual test conditions. The examples are illustrative and should be loaded through the UI or browser storage only in a controlled test session.

## 1. Standard event data

| Data ID | Date | Time | Title | Purpose |
|---|---|---|---|---|
| DATA-001 | Current local date | 09:00 | Team Standup | Today's event |
| DATA-002 | Current local date | 13:30 | Project Review | Multiple events on one day |
| DATA-003 | Current local date | 08:00 | Morning Planning | Verify chronological sorting |
| DATA-004 | A date in the next month | 10:15 | Dentist Appointment | Future date and month navigation |
| DATA-005 | A date in the previous month | 16:45 | Follow-up Call | Past/previous-month display |
| DATA-006 | Any valid date | 00:00 | Midnight Check | Minimum time boundary |
| DATA-007 | Any valid date | 23:59 | End of Day Review | Maximum time boundary |
| DATA-008 | Any valid date | 11:00 | Quarterly Planning — Finance & Operations | Punctuation and longer title |

Replace relative date descriptions with actual dates at execution time and record the chosen values in the test run.

## 2. Title boundary values

- Empty string
- Whitespace only
- One character: `A`
- 100 characters
- 101 characters
- Unicode: `Café — résumé`
- Emoji: `Planning 🗓️`
- HTML-like text: `<b>Important</b>`
- Script-like text: `<script>alert(1)</script>`
- Punctuation: `Review: Q&A / R&D (Draft #2)`

The HTML-like and script-like examples are security-oriented display tests. They must render as text and must not execute.

## 3. Date boundary values

Use dates appropriate to the current test year:
- January 1
- December 31
- February 28
- February 29 in a leap year
- February 29 in a non-leap year (invalid)
- A month beginning on Sunday
- A month beginning on Saturday
- A month requiring six calendar rows

## 4. Time boundary values

Valid:
- `00:00`
- `08:05`
- `12:00`
- `13:30`
- `23:59`

Invalid programmatic values:
- `24:00`
- `12:60`
- `9:00`
- Empty value

## 5. Suggested storage fixtures

Valid array:

```json
[
  {
    "id": "fixture-001",
    "date": "2026-12-12",
    "time": "09:00",
    "title": "Team Standup"
  },
  {
    "id": "fixture-002",
    "date": "2026-12-12",
    "time": "13:30",
    "title": "Project Review"
  }
]
```

Malformed JSON fixture:

```text
{"id": "fixture-001", "date":
```

Wrong top-level type fixture:

```json
{
  "id": "fixture-001",
  "date": "2026-12-12",
  "time": "09:00",
  "title": "Not an array"
}
```

Mixed-validity fixture:

```json
[
  {
    "id": "fixture-valid",
    "date": "2026-12-12",
    "time": "09:00",
    "title": "Valid event"
  },
  {
    "id": "fixture-invalid",
    "date": "not-a-date",
    "time": "09:00",
    "title": "Invalid event"
  }
]
```

Before using fixtures, back up or clear the browser's existing `dailySchedulerEvents` localStorage value. Restore the original value after testing.

## 6. Data handling cautions

- Use dates in `YYYY-MM-DD` format.
- Use 24-hour time in `HH:mm` format.
- Do not use production or personal calendar data.
- Record the browser's local time zone when testing date boundaries.
- Avoid relying on a hard-coded date for tests that use the current day.
