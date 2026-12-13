# Scheduling App — Happy Paths

Happy paths describe the expected successful behavior when users provide valid input and follow the intended workflow.

## HP-001 — First-time use

**Given** the user has no saved events  
**When** the user opens the application  
**Then** the current month is displayed  
**And** today's date is selected  
**And** dashboard counts are zero  
**And** the daily schedule shows an empty state.

## HP-002 — Add an event for today

**Given** the application is open  
**And** the user is in add-event mode  
**When** the user enters a valid time and title for today  
**And** submits the form  
**Then** the event is saved  
**And** the event appears in today's schedule  
**And** the dashboard counts update  
**And** the event remains after refresh.

## HP-003 — Add an event for a future date

**Given** the application is open  
**When** the user selects a valid future date, time, and title  
**And** submits the form  
**Then** the event is saved against that date  
**And** the calendar shows an event indicator for that date  
**And** selecting the date displays the event.

## HP-004 — Add multiple events in chronological order

**Given** a date is selected  
**When** the user adds multiple events in a non-chronological entry order  
**Then** the selected-day schedule displays them from earliest to latest.

## HP-005 — Edit an event

**Given** an event exists  
**When** the user chooses Edit  
**And** updates the title, date, or time with valid values  
**And** saves the changes  
**Then** the existing event is updated  
**And** no additional event is created  
**And** the changes persist after refresh.

## HP-006 — Delete an event

**Given** an event exists  
**When** the user chooses Delete  
**And** confirms the deletion  
**Then** the event is removed  
**And** calendar indicators and dashboard counts update  
**And** the event remains deleted after refresh.

## HP-007 — Browse months and return to today

**Given** the application is open  
**When** the user navigates forward or backward through months  
**Then** the displayed month changes correctly  
**When** the user chooses Today  
**Then** the current month and today's date are selected.

## HP-008 — Cancel deletion

**Given** an event exists  
**When** the user chooses Delete  
**And** cancels the confirmation prompt  
**Then** the event remains visible and saved.

## HP-009 — Cancel editing

**Given** an event exists  
**When** the user enters edit mode and changes a field  
**And** chooses Cancel  
**Then** the original event remains unchanged  
**And** the form returns to add mode.
