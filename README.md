# Ketan Shaw – Developer Portfolio

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-0f62fe?style=for-the-badge&logo=github&logoColor=white)](https://ketan-07.github.io/portfolio)
[![GitHub](https://img.shields.io/badge/GitHub-Ketan--07-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Ketan-07/portfolio)

> 🚀 **[View Live Portfolio →](https://ketan-07.github.io/Portfolio/)**

A clean, modern, recruiter-friendly developer portfolio built with **pure HTML5, CSS3, and Vanilla JavaScript**. No frameworks. No build tools. Instant load.

---

## Run Locally (Instant – No Install Needed)

```bash
python server.py
```

Opens automatically at **http://localhost:3000** in your browser.

Uses Python's built-in HTTP server — zero dependencies, starts in under a second.

---

## Deploy Live on GitHub Pages (Free)

1. Push this folder to a GitHub repo named `portfolio`
2. Go to repo → **Settings** → **Pages**
3. Source → **Deploy from a branch** → Branch: `main` → Folder: `/ (root)`
4. Click **Save**

Your portfolio goes live at:
```
https://ketan-07.github.io/portfolio
```

---

## Project Structure

```
portfolio/
│
├── index.html              ← Main portfolio page
├── server.py               ← Local development server
├── README.md
├── LICENSE
├── .gitignore
│
├── assets/
│   ├── css/
│   │   └── style.css       ← All styles
│   ├── js/
│   │   └── script.js       ← All JavaScript
│   └── images/
│       └── profile.jpg     ← Your profile photo
│
└── resume/
    └── resume.pdf          ← Downloadable resume
```

---

## Customization Guide

### Replace Profile Photo
1. Name your photo `profile.jpg`
2. Place it at `assets/images/profile.jpg`

### Replace Resume
1. Name your file `resume.pdf`
2. Place it at `resume/resume.pdf`

### Add a New Project
In `index.html`, find the `projects-grid` section and copy the block between:
```html
<!-- ===== START PROJECT CARD ===== -->
...
<!-- ===== END PROJECT CARD ===== -->
```
Paste below the last card and update the title, description, tags, and links. The grid auto-adjusts — no CSS changes needed.

### Change Accent Color
In `assets/css/style.css`, update inside `:root`:
```css
--accent:       #3b82f6;
--accent-light: #60a5fa;
--accent-dark:  #1d4ed8;
```

---

## Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Markup     | HTML5 (semantic)                  |
| Styles     | CSS3 (custom properties, grid)    |
| Scripts    | Vanilla JavaScript (ES6+)         |
| Hosting    | GitHub Pages                      |
| Local Dev  | Python built-in HTTP server       |
| Fonts      | Inter + JetBrains Mono            |

---

## License

MIT © 2025 Ketan Shaw
