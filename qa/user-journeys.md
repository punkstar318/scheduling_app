# Scheduling App — User Journeys

User journeys describe user goals across multiple screens or interactions. They will be expanded into detailed test cases later.

## JNY-001 — Open the scheduler and understand the day

**Goal:** Quickly understand today's schedule.

**Starting state:** App is opened for the first time or with previously saved events.

**Journey:**
1. User opens the application.
2. Application loads saved events from localStorage.
3. Calendar displays the current month.
4. Today's date is visually identified and selected.
5. Daily Schedule displays events for today in chronological order.
6. Dashboard displays today's, upcoming, and total event counts.

**Expected outcome:** User can immediately understand today's schedule and overall event totals.

## JNY-002 — Create an event for today

**Goal:** Add a new event to today's schedule.

**Journey:**
1. User enters a time.
2. User enters an event title.
3. User submits the form with today's date.
4. Application validates the values.
5. Event is added to application state.
6. Event is saved to localStorage.
7. Calendar indicator and daily event list update.
8. Dashboard counts update.

**Expected outcome:** New event appears once, at the correct time, and remains after refresh.

## JNY-003 — Schedule an event on another date

**Goal:** Create an event in the future or on another calendar date.

**Journey:**
1. User selects a date in the date input or selects a date in the calendar.
2. User enters time and title.
3. User submits the form.
4. Application saves the event.
5. Calendar shows an event indicator on the target date.
6. Selecting that date displays the event.

**Expected outcome:** Event is associated with the exact date entered, not accidentally assigned to today.

## JNY-004 — Find events in another month

**Goal:** Navigate to a different month and inspect scheduled events.

**Journey:**
1. User selects Previous Month or Next Month.
2. Calendar heading and date grid update.
3. User selects a date.
4. Daily Schedule displays events for that date.
5. User selects Today to return to the current date.

**Expected outcome:** Month navigation and date selection remain consistent.

## JNY-005 — Edit an existing event

**Goal:** Correct or reschedule an event.

**Journey:**
1. User selects the date containing the event.
2. User selects Edit on the event.
3. Form is populated with the existing date, time, and title.
4. User changes one or more values.
5. User selects Save Changes.
6. Updated event appears on the correct date and time.
7. Updated values persist after refresh.

**Expected outcome:** Existing event is updated; a duplicate event is not created.

## JNY-006 — Cancel an edit

**Goal:** Exit edit mode without changing the saved event.

**Journey:**
1. User selects Edit on an event.
2. Form is populated.
3. User changes one or more fields.
4. User selects Cancel.
5. Form returns to add mode.
6. Original event remains unchanged.

**Expected outcome:** Unsaved edits are discarded and saved data is preserved.

## JNY-007 — Delete an event

**Goal:** Remove an event that is no longer needed.

**Journey:**
1. User selects the date containing the event.
2. User selects Delete.
3. Application displays a confirmation prompt.
4. User confirms deletion.
5. Event is removed from state and localStorage.
6. Calendar indicators, event list, and dashboard counts update.

**Expected outcome:** Deleted event no longer appears and does not return after refresh.

## JNY-008 — Keep an event by declining deletion

**Goal:** Avoid accidentally deleting an event.

**Journey:**
1. User selects Delete.
2. Confirmation prompt appears.
3. User chooses Cancel.
4. Application retains the event.

**Expected outcome:** Event remains unchanged in the list and storage.

## JNY-009 — Recover from an empty schedule

**Goal:** Use the application when no events exist.

**Journey:**
1. User opens the application with empty storage.
2. Dashboard shows zero counts.
3. Daily Schedule displays an empty state.
4. User adds an event.
5. Empty state is replaced by the event card.

**Expected outcome:** Empty state is clear and the user can create an event without errors.

## JNY-010 — Return to the current date

**Goal:** Quickly return to today's schedule after browsing other dates.

**Journey:**
1. User navigates to another month.
2. User selects another date.
3. User selects Today.
4. Current month and today's selected-day schedule display.

**Expected outcome:** Calendar returns to the actual current local date.
