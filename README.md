# Nexus Attendance | Web-Based NFC Management System

A modern, browser-based NFC Attendance System built with HTML, CSS, and Vanilla JavaScript. It leverages best practices in 2024 UI design (glassmorphism, vibrant gradients, micro-animations) to deliver a seamless user experience.

## Features

- **Modern UI**: Clean, premium 2024 design aesthetics using `Outfit` typography and Font Awesome icons.
- **NFC Simulation**: Allows testing the workflow even without physical NFC hardware via a "Simulate Scan" button.
- **Web NFC API Support**: Automatically detects and enables native NFC scanning on supported devices (primarily Chrome on Android).
- **Live Dashboard**: Real-time attendance log with visual indicators, status badges, and animated additions.
- **Local State**: Maintains a session-level attendance history to track active scans and prevent immediate duplicates.

## Setup & Usage

1. **Clone or Download the Repository:**
   Save all files in a single directory.

2. **Run Locally:**
   Because this application uses standard HTML/CSS/JS, you can simply open `index.html` in any modern web browser.
   To test experimental Web NFC capabilities, you must serve the files over HTTPS (or test on `localhost`). You can use a local web server (e.g., Python's `http.server`, `Live Server` in VSCode, or `http-server` from npm).

   ```bash
   npx http-server .
   ```

3. **How to Use:**
   - **Simulate:** Click "Simulate Scan" to mimic a student tapping their ID card. The simulator picks a random mock student and registers them.
   - **Real NFC:** If viewing on a supported mobile device (like Chrome on Android with NFC turned on), a "Start Real NFC" button will appear. Tapping it will prompt the browser to listen for native NFC signals.

## Suggestions for Future Improvements

- **Database Integration:** Connect the frontend to a real backend (e.g., Firebase, Supabase, or a Node.js Express API with MongoDB/PostgreSQL) to store attendance records permanently.
- **Authentication:** Add login roles for Faculty and Students. Faculty can create sessions, and Students can view their personal attendance records.
- **Export Functionality:** Implement CSV or PDF export of the attendance log for offline administration.
- **PWA (Progressive Web App):** Add a `manifest.json` and a service worker to make the app installable on mobile devices.

## Technologies

- **Frontend core:** HTML5, CSS3, ES6 JavaScript
- **Styling Details:** CSS Variables, Grid/Flexbox Layouts, CSS Animations (`@keyframes`)
- **APIs:** Web NFC API
