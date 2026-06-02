# Light Dark Mode Application

A responsive React application built using a **Class Component** that allows users to seamlessly switch the application's theme between Dark Mode and Light Mode with a simple button click.

## Features

- **Default Theme:** The application initializes in **Dark Mode** when opened.
- **Dynamic State Management:** Uses React Class Component state (`this.state` and `this.setState`) to keep track of the current theme toggle.
- **Dynamic Conditional Styling:** Modifies CSS class names (`dark-mode` / `light-mode`) dynamically based on state to transition background and text colors cleanly.
- **Adaptive Button Text:** The button text automatically changes to represent the opposite theme (e.g., displays "Light Mode" when the app is in Dark Mode, and vice versa).

---

## Technical Specifications

- **Frontend Library:** React.js
- **Component Architecture:** Class-based Component (`React.Component`)
- **Styling:** Custom Vanilla CSS with smooth component transitions.

---

## Project Structure

The key files used for implementing this functionality are located in the `src/components/` directory:

```text
src/
└── components/
    └── LightDarkMode/
        ├── index.js      # Class Component containing the logic and rendering markup
        └── index.css     # Style rules governing the Dark and Light theme states
```
