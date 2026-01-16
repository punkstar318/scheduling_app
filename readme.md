# Scheduling App
## Overview
A client side scheduling app that allows users to create, manage, and view scheduled events using HTML, CSS, and JavaScript. It's designed with clean state management, accessibility awareness, and real-world UI behavior in mind.

## Architecture
### Frontend Stack
- **HTML:** Semantic structure (form controls, labels, sections)
- **CSS:** Responsive layout, visual state indicators
- **JavaScript:** State-driven rendering, event handling persistence

## State Management
- UI is always rendered from state (no DOM mutation shortcuts)
- Events are stored as objects in a single `events` array
- Each event includes:<br>
  ```javascript
  {
    id,     // unique identifier
    date,   // scheduled day
    time,   // scheduled day
    title   // event description
  }
  ```
  

