
/* =========================================
   DAILY SCHEDULER
   Application Logic
========================================= */

// =========================================
// 1. DOM ELEMENTS
// =========================================

const eventForm = document.getElementById("event-form");
const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");
const titleInput = document.getElementById("title");
const scheduleContainer = document.getElementById("schedule");
const feedback = document.getElementById("form-feedback");
const submitButton = document.getElementById("submit-button");

if (
    !eventForm ||
    !dateInput ||
    !timeInput ||
    !titleInput ||
    !scheduleContainer ||
    !feedback ||
    !submitButton
) {
    throw new Error("Scheduler initialization failed: required HTML elements are missing.");
}

// =========================================
// 2. APPLICATION STATE
// =========================================

const STORAGE_KEY = "dailySchedulerEvents";

const today = getLocalDateString(new Date());

let events = loadEvents();

let selectedDate = today;

let currentMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1
);

let editingEventId = null;

// =========================================
// 3. DATE UTILITIES
// =========================================

function getLocalDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function parseLocalDate(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);

    return new Date(year, month - 1, day);
}

function formatDate(dateString, options = {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
}) {
    return parseLocalDate(dateString).toLocaleDateString(
        undefined,
        options
    );
}

function formatTime(timeString) {
    const [hours, minutes] = timeString.split(":").map(Number);

    const date = new Date();
    date.setHours(hours, minutes, 0, 0);

    return date.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit"
    });
}

function isValidDate(dateString) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        return false;
    }

    const date = parseLocalDate(dateString);

    return getLocalDateString(date) === dateString;
}

// =========================================
// 4. DATA VALIDATION
// =========================================

function isValidEvent(event) {
    return (
        event &&
        typeof event.id === "string" &&
        event.id.length > 0 &&
        isValidDate(event.date) &&
        typeof event.time === "string" &&
        /^([01]\d|2[0-3]):[0-5]\d$/.test(event.time) &&
        typeof event.title === "string" &&
        event.title.trim().length > 0 &&
        event.title.trim().length <= 100
    );
}

// =========================================
// 5. LOCAL STORAGE
// =========================================

function loadEvents() {
    try {
        const storedEvents = localStorage.getItem(STORAGE_KEY);

        if (!storedEvents) {
            return [];
        }

        const parsedEvents = JSON.parse(storedEvents);

        if (!Array.isArray(parsedEvents)) {
            console.warn("Saved scheduler data was not an array.");
            return [];
        }

        return parsedEvents.filter(isValidEvent);
    } catch (error) {
        console.error("Unable to load saved events:", error);
        return [];
    }
}

function saveEvents() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(events)
        );

        return true;
    } catch (error) {
        console.error("Unable to save events:", error);
        showFeedback(
            "Unable to save changes. Check your browser storage.",
            true
        );

        return false;
    }
}

// =========================================
// 6. EVENT UTILITIES
// =========================================

function sortEvents(eventList) {
    return [...eventList].sort((a, b) => {
        const dateComparison = a.date.localeCompare(b.date);

        if (dateComparison !== 0) {
            return dateComparison;
        }

        return a.time.localeCompare(b.time);
    });
}

function generateId() {
    if (typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// =========================================
// 7. FEEDBACK
// =========================================

function showFeedback(message, isError = false) {
    feedback.textContent = message;
    feedback.classList.toggle("error", isError);
}

function clearFeedback() {
    feedback.textContent = "";
    feedback.classList.remove("error");
}

titleInput.addEventListener("input", () => {
    if (titleInput.value.length > 100) {
        titleInput.value = "";

        showFeedback(
            "Error: Maximum character limit is 100.",
            true
        );
    } else {
        clearFeedback();
    }
});

// =========================================
// 8. DASHBOARD STATISTICS
// =========================================

function renderDashboard() {
    const todaysEvents = events.filter(
        event => event.date === today
    );

    const upcomingEvents = events.filter(
        event => event.date > today
    );

    const dashboard = `
        <section class="dashboard-stats"
            aria-label="Schedule statistics">

            <article class="stat-card">
                <span>Today's Events</span>
                <strong>${todaysEvents.length}</strong>
            </article>

            <article class="stat-card">
                <span>Upcoming Events</span>
                <strong>${upcomingEvents.length}</strong>
            </article>

            <article class="stat-card">
                <span>Total Events</span>
                <strong>${events.length}</strong>
            </article>

        </section>
    `;

    return dashboard;
}

// =========================================
// 9. CALENDAR RENDERING
// =========================================

function renderCalendar() {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const monthTitle = currentMonth.toLocaleDateString(
        undefined,
        {
            month: "long",
            year: "numeric"
        }
    );

    const firstDay = new Date(year, month, 1);
    const startingDay = firstDay.getDay();

    const calendarStart = new Date(year, month, 1 - startingDay);

    const weekdays = [
        "Sun", "Mon", "Tue", "Wed",
        "Thu", "Fri", "Sat"
    ];

    const weekdayMarkup = weekdays.map(day => `
        <div class="weekday">${day}</div>
    `).join("");

    const dayMarkup = [];

    for (let i = 0; i < 42; i++) {
        const calendarDate = new Date(
            calendarStart.getFullYear(),
            calendarStart.getMonth(),
            calendarStart.getDate() + i
        );

        const dateString = getLocalDateString(calendarDate);

        const dayEvents = events.filter(
            event => event.date === dateString
        );

        const isToday = dateString === today;
        const isSelected = dateString === selectedDate;
        const isOtherMonth = calendarDate.getMonth() !== month;

        const classes = [
            "calendar-day",
            isToday ? "today" : "",
            isSelected ? "selected" : "",
            isOtherMonth ? "other-month" : ""
        ].filter(Boolean).join(" ");

        const dots = dayEvents.slice(0, 4).map(() => `
            <span class="event-dot"></span>
        `).join("");

        const count = dayEvents.length > 4
            ? `<span class="event-count">+${dayEvents.length - 4}</span>`
            : "";

        dayMarkup.push(`
            <button
                type="button"
                class="${classes}"
                data-action="select-date"
                data-date="${dateString}"
                aria-label="${formatDate(dateString, {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric"
                })}, ${dayEvents.length} events"
                aria-pressed="${isSelected}">

                <span class="day-number">
                    ${calendarDate.getDate()}
                </span>

                <span class="event-indicator" aria-hidden="true">
                    ${dots}
                    ${count}
                </span>

            </button>
        `);
    }

    return `
        <section class="calendar-panel"
            aria-label="Monthly calendar">

            <div class="calendar-toolbar">

                <h2>${monthTitle}</h2>

                <div class="calendar-navigation">

                    <button
                        type="button"
                        data-action="previous-month"
                        aria-label="Previous month">
                        &#8249;
                    </button>

                    <button
                        type="button"
                        class="today-button"
                        data-action="go-today">
                        Today
                    </button>

                    <button
                        type="button"
                        data-action="next-month"
                        aria-label="Next month">
                        &#8250;
                    </button>

                </div>
            </div>

            <div class="calendar-grid">
                ${weekdayMarkup}
                ${dayMarkup.join("")}
            </div>

        </section>
    `;
}

// =========================================
// 10. SELECTED DAY EVENT LIST
// =========================================

function renderDayEvents() {
    const selectedEvents = sortEvents(
        events.filter(event => event.date === selectedDate)
    );

    const eventMarkup = selectedEvents.length
        ? selectedEvents.map(event => `
            <article class="event-card">

                <span class="event-time">
                    ${formatTime(event.time)}
                </span>

                <h3>${escapeHTML(event.title)}</h3>

                <div class="event-actions">

                    <button
                        type="button"
                        data-action="edit-event"
                        data-id="${escapeHTML(event.id)}">
                        Edit
                    </button>

                    <button
                        type="button"
                        class="delete-button"
                        data-action="delete-event"
                        data-id="${escapeHTML(event.id)}">
                        Delete
                    </button>

                </div>
            </article>
        `).join("")
        : `
            <div class="empty-state">
                <p>No events scheduled for this day.</p>
            </div>
        `;

    return `
        <section class="day-panel"
            aria-label="Selected day schedule">

            <h2>Daily Schedule</h2>

            <p class="day-subtitle">
                ${formatDate(selectedDate)}
                · ${selectedEvents.length} events
            </p>

            <div class="event-list">
                ${eventMarkup}
            </div>

        </section>
    `;
}

// =========================================
// 11. MAIN RENDER FUNCTION
// =========================================

function renderApp() {
    scheduleContainer.innerHTML = `
        ${renderDashboard()}

        <div class="calendar-layout">
            ${renderCalendar()}
            ${renderDayEvents()}
        </div>
    `;

    submitButton.textContent = editingEventId
        ? "Save Changes"
        : "Add Event";

    const cancelButton = document.getElementById("cancel-edit");

    if (cancelButton) {
        cancelButton.hidden = !editingEventId;
    }
}

// =========================================
// 12. ADD / EDIT EVENTS
// =========================================

eventForm.addEventListener("submit", event => {
    event.preventDefault();

    clearFeedback();

    const date = dateInput.value;
    const time = timeInput.value;
    const title = titleInput.value.trim();

    if (!isValidDate(date)) {
        showFeedback("Please select a valid date.", true);
        dateInput.focus();
        return;
    }

    if (!time) {
        showFeedback("Please select a time.", true);
        timeInput.focus();
        return;
    }

    if (!title) {
        showFeedback("Please enter an event title.", true);
        titleInput.focus();
        return;
    }

    if (title.length > 100) {
        showFeedback("Event titles cannot exceed 100 characters.", true);
        titleInput.focus();
        return;
    }

    if (editingEventId) {
        const existingEvent = events.find(
            item => item.id === editingEventId
        );

        if (!existingEvent) {
            showFeedback("This event could not be found.", true);
            resetForm();
            return;
        }

        const updatedEvents = events.map(item => {
            if (item.id === editingEventId) {
                return {
                    ...item,
                    date,
                    time,
                    title
                };
            }

            return item;
        });

        const previousEvents = events;
        events = updatedEvents;

        if (!saveEvents()) {
            events = previousEvents;
            return;
        }

        selectedDate = date;

        showFeedback("Event updated successfully.");
    } else {
        const newEvent = {
            id: generateId(),
            date,
            time,
            title
        };

        const previousEvents = events;
        events = [...events, newEvent];

        if (!saveEvents()) {
            events = previousEvents;
            return;
        }

        selectedDate = date;

        showFeedback("Event added successfully.");
    }

    currentMonth = new Date(
        parseLocalDate(selectedDate).getFullYear(),
        parseLocalDate(selectedDate).getMonth(),
        1
    );

    resetForm(false);
    renderApp();
});

// =========================================
// 13. RESET FORM
// =========================================

function resetForm(clearMessage = true) {
    eventForm.reset();

    editingEventId = null;

    dateInput.value = selectedDate;

    if (clearMessage) {
        clearFeedback();
    }

    renderApp();
}

// Create cancel button for edit mode.

const cancelButton = document.createElement("button");

cancelButton.type = "button";
cancelButton.id = "cancel-edit";
cancelButton.className = "cancel-button";
cancelButton.textContent = "Cancel";
cancelButton.hidden = true;

eventForm.appendChild(cancelButton);

cancelButton.addEventListener("click", () => {
    resetForm();
});

// =========================================
// 14. EDIT EVENT
// =========================================

function editEvent(id) {
    const eventToEdit = events.find(
        event => event.id === id
    );

    if (!eventToEdit) {
        showFeedback("Event not found.", true);
        return;
    }

    editingEventId = id;

    dateInput.value = eventToEdit.date;
    timeInput.value = eventToEdit.time;
    titleInput.value = eventToEdit.title;

    clearFeedback();
    renderApp();

    titleInput.focus();

    eventForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// =========================================
// 15. DELETE EVENT
// =========================================

function deleteEvent(id) {
    const eventToDelete = events.find(
        event => event.id === id
    );

    if (!eventToDelete) {
        showFeedback("Event not found.", true);
        return;
    }

    const confirmed = window.confirm(
        `Are you sure you want to delete "${eventToDelete.title}"?`
    );

    if (!confirmed) {
        return;
    }

    const previousEvents = events;

    events = events.filter(
        event => event.id !== id
    );

    if (!saveEvents()) {
        events = previousEvents;
        return;
    }

    if (editingEventId === id) {
        resetForm();
    }

    showFeedback("Event deleted successfully.");
    renderApp();
}

// =========================================
// 16. CALENDAR INTERACTIONS
// =========================================

scheduleContainer.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const action = button.dataset.action;

    switch (action) {
        case "select-date": {
            selectedDate = button.dataset.date;

            if (editingEventId) {
                resetForm();
            }

            clearFeedback();
            renderApp();
            break;
        }

        case "previous-month": {
            currentMonth = new Date(
                currentMonth.getFullYear(),
                currentMonth.getMonth() - 1,
                1
            );

            renderApp();
            break;
        }

        case "next-month": {
            currentMonth = new Date(
                currentMonth.getFullYear(),
                currentMonth.getMonth() + 1,
                1
            );

            renderApp();
            break;
        }

        case "go-today": {
            selectedDate = today;

            currentMonth = new Date(
                new Date().getFullYear(),
                new Date().getMonth(),
                1
            );

            resetForm();
            break;
        }

        case "edit-event": {
            editEvent(button.dataset.id);
            break;
        }

        case "delete-event": {
            deleteEvent(button.dataset.id);
            break;
        }
    }
});

// =========================================
// 17. INITIALIZE APPLICATION
// =========================================

dateInput.value = today;

renderApp();

console.log("Daily Scheduler initialized successfully.");
