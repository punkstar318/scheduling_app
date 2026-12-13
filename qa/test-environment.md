# Scheduling App — Test Environment

## 1. Application requirements

- Static HTML, CSS, and JavaScript files
- Modern browser with JavaScript enabled
- Browser localStorage support
- No backend, database, account, or external API required

## 2. Browsers

At minimum, plan coverage for:
- Google Chrome — current stable version
- Mozilla Firefox — current stable version
- Microsoft Edge — current stable version
- Safari — current stable version, especially for iPhone/iPad behavior

Record the exact browser version for each execution run. Do not assume identical behavior across browsers.

## 3. Viewports and devices

Suggested viewport coverage:

| Profile | Approximate viewport | Focus |
|---|---:|---|
| Desktop | 1440 × 900 | Full calendar and side panel |
| Laptop | 1280 × 800 | Layout fit and navigation |
| Tablet | 768 × 1024 | Responsive stacking |
| Mobile | 390 × 844 | Form and calendar usability |
| Small mobile | 320 × 568 | Narrow layout and overflow |

These are representative viewport sizes, not a complete device compatibility guarantee.

## 4. Setup

1. Obtain the latest project files.
2. Open `index.html` in the target browser or serve the folder with a local static server.
3. Open browser developer tools.
4. Check the Console for JavaScript errors.
5. Check the Network panel for missing CSS or JavaScript files.
6. Confirm the application initializes and the calendar appears.
7. Record browser, OS, viewport, and build/commit identifier.

## 5. Clean-state setup

To test first-time use:
1. Open developer tools.
2. Open the browser's Application/Storage panel.
3. Locate Local Storage for the app's origin.
4. Remove the `dailySchedulerEvents` key.
5. Reload the application.
6. Confirm the empty state and zero counts.

Only clear storage in a dedicated test session; this permanently removes the app's saved events for that origin.

## 6. Persistence setup

The application uses this key:

```text
dailySchedulerEvents
```

Use the browser's developer tools to inspect the stored JSON during controlled testing. Do not modify storage manually unless the test specifically requires a data fixture.

## 7. Evidence capture

For failures, capture:
- Screenshot showing the issue
- Browser console output, if relevant
- Browser and OS version
- Viewport dimensions
- Test data used
- Steps to reproduce
- Expected versus actual result

Do not include personal or sensitive information in screenshots.

## 8. Execution record template

| Field | Value |
|---|---|
| Test run ID | |
| Date/time | |
| Build/commit | |
| Tester | |
| OS/device | |
| Browser/version | |
| Viewport | |
| Test ID(s) | |
| Result | Not run |
| Defect reference | |
| Evidence location | |
| Notes | |
