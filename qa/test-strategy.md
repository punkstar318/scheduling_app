# Scheduling App — Test Strategy

## 1. Purpose

Define a practical QA approach for validating the Scheduling App's core scheduling workflows, state-driven rendering, persistence, calendar behavior, responsive presentation, and accessibility.

## 2. Product overview

Scheduling App is a client-side calendar tool. Users can create, view, edit, and delete scheduled events. Event data is held in one JavaScript `events` array and persisted in browser `localStorage`.

Each event has this shape:

```javascript
{
  id: "unique-id",
  date: "YYYY-MM-DD",
  time: "HH:mm",
  title: "Event description"
}
```

## 3. In-scope functionality

- Initial application load
- Calendar month display
- Previous month, next month, and Today navigation
- Date selection
- Selected-day event list
- Add event
- Edit event
- Delete event and confirmation
- Chronological sorting
- Dashboard event counts
- Browser storage load/save behavior
- Form validation and feedback
- Safe display of user-entered event titles
- Responsive layout
- Keyboard and assistive-technology accessibility

## 4. Out of scope for the current version

Unless product requirements change, do not treat these as committed functionality:
- User accounts or authentication
- Cloud synchronization or multi-device sharing
- Multiple calendars
- Invitations or attendee management
- Email, SMS, or push notifications
- Time zones and travel-aware scheduling
- Recurring events
- Search, tags, categories, or filtering
- Week/day calendar views
- Drag-and-drop rescheduling
- Backend API or database integration

These may be considered future enhancements, not release blockers for the current agreed scope.

## 5. Test approach

### Functional testing
Validate each user-facing feature against its expected behavior. Prioritize add, view, edit, delete, navigation, and persistence.

### Integration testing
Validate interactions between the form, application state, rendering functions, calendar, selected-day list, and localStorage.

### Regression testing
After changes, rerun core event-management workflows and verify existing saved events remain correct.

### Responsive/UI testing
Check layout at desktop, tablet, and mobile viewport sizes. Look for clipping, overlap, unusable controls, and horizontal scrolling.

### Accessibility testing
Check semantic landmarks, form labels, keyboard operation, visible focus, button names, selected-date state, feedback announcements, contrast, and zoom/reflow.

### Negative and boundary testing
Test missing/invalid values, long titles, invalid stored data, storage failures, date boundaries, and unusual event volumes.

## 6. Risk-based priorities

| Priority | Area | Reason |
|---|---|---|
| P0 | Add/view/edit/delete | Core value of the application |
| P0 | Persistence | Users must not unexpectedly lose saved events |
| P1 | Calendar navigation/date selection | Required to find and manage events |
| P1 | Validation and safe text rendering | Prevents invalid data and unsafe rendering |
| P1 | Dashboard counts and sorting | Helps users trust the schedule |
| P1 | Responsive layout | App must remain usable on small screens |
| P2 | Accessibility refinements | Essential quality requirement; validate throughout |
| P2 | High-volume and unusual data | Protects against rendering and usability problems |

## 7. Entry criteria

- HTML, CSS, and JavaScript files are present and load without missing-resource errors.
- The app can be opened in a supported browser.
- Required HTML element IDs match the JavaScript selectors.
- The test environment and browser version are recorded.
- Test data is available or the browser storage is cleared for a clean run.

## 8. Exit criteria

- All P0 scenarios have been executed.
- No open critical or high-severity defects remain.
- Core add/edit/delete/persistence journeys pass.
- No unresolved data-loss issue remains.
- Responsive and basic keyboard checks are completed.
- Failures, defects, limitations, and untested areas are documented.

## 9. Test evidence

For each executed test, record:
- Test ID
- Build/commit identifier
- Browser and version
- Device/viewport
- Preconditions and test data
- Actual result
- Pass/fail/blocked/not-run status
- Screenshot or screen recording when useful
- Defect ID for failures

## 10. Known implementation risks to verify

These are review points, not confirmed runtime defects:
- Storage access can fail in restricted/private contexts or when quota is exceeded.
- Invalid stored records are filtered during load; confirm whether silent removal is acceptable.
- The app currently permits multiple events at the same date and time; confirm whether this is intended.
- Calendar dates are generated using local browser dates; verify behavior around month/year boundaries and daylight-saving changes.
- The delete confirmation uses the browser's native confirmation dialog.
- The current implementation uses HTML string rendering. Event titles are escaped; verify all dynamic values remain safely encoded.
- The fixed 42-cell month grid should be checked for months that need five or six calendar rows.
- Recurring events, search, tags, and week/day views are not part of the current implementation.

## 11. Assumptions requiring product confirmation

1. Are events in the past allowed?
2. Are overlapping or same-time events allowed?
3. Is a title limit of 100 characters acceptable?
4. Should deleting an event require confirmation?
5. Should malformed saved records be discarded, recovered, or surfaced to the user?
6. Should the calendar week begin on Sunday?
7. Should the selected date remain selected after refresh, or should the app always open on today?
