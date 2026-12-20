# Bavani Muthu — Developer Portfolio

Personal software developer portfolio built with semantic **HTML5**, modern **CSS3**, and vanilla **JavaScript** (zero build step, zero runtime framework overhead).

## Overview

Designed with an editorial off-white aesthetic, high-contrast charcoal typography, and a focused cobalt accent to present my education, internship experience at **Dynamic Liquids**, technical skills, and four featured projects:

1. **AquaCare** — Full-stack water purification e-commerce & service management platform (Flutter + React + Firebase)
2. **Smart Spam Detection System** — On-device SMS message classification project (`HAM`, `SPAM`, `SMISHING`)
3. **Expense Tracker** — Personal finance Flutter app with INR (`₹`) tracking, receipt attachment, and budgets
4. **FitPulse** — Dark-themed Material 3 Flutter fitness tracking app

## Features

- Responsive sticky navigation bar with active-section highlighting and mobile drawer menu
- Bespoke interactive hero code-architecture switcher (`Mobile` / `Web` / `ML`)
- AquaCare dual-device **UI Architecture Preview** using real product images from the AquaCare catalog
- Interactive conceptual previews for Smart Spam Detection, Expense Tracker, and FitPulse
- Accessible project notes modal, one-click email copy with live status toast, and keyboard focus support
- Print-ready resume page (`resume.html`) with ATS-friendly A4 styling
- SEO & Open Graph metadata plus custom SVG monogram favicon

## Project Structure

```text
portfolio/
├── index.html
├── styles.css
├── script.js
├── resume.html
├── assets/
│   ├── favicon.svg
│   └── aquacare/
│       ├── purifier_copper.jpg
│       ├── purifier_commercial.jpg
│       ├── filters_set.jpg
│       └── pump_booster.jpg
├── readmes/
│   ├── aquacare/README.md
│   ├── smart-spam-detection/README.md
│   ├── expense-tracker/README.md
│   └── fitpulse/README.md
└── README.md
```

## Running Locally

Open `index.html` directly in a browser, or serve it with any static server:

```bash
# Using Python
python -m http.server 8080

# Or using VS Code Live Server
# Right-click index.html -> Open with Live Server
```

Then visit `http://localhost:8080`.

## Replacing the Resume

- `resume.html` provides a clean printable resume you can save as PDF straight from your browser (**Print / Save as PDF**).
- If you prefer linking a pre-exported PDF, save it at `assets/Bavani_Muthu_Resume.pdf` and update the `href="resume.html"` links in `index.html`.

## Screenshots

No live production screenshots are committed yet. Add screenshots under `assets/screenshots/` when deploying.

## Contact

- **Email:** [bavanim0905@gmail.com](mailto:bavanim0905@gmail.com)
- **GitHub:** [github.com/bavani-dev](https://github.com/bavani-dev)
- **LinkedIn:** [linkedin.com/in/bavani-muthu-27685040a](https://www.linkedin.com/in/bavani-muthu-27685040a/)
