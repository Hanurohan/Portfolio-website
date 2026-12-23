# Hanu Rohan — Personal Portfolio

A responsive personal portfolio website built with HTML, CSS, and vanilla JavaScript to showcase my software engineering work, applied AI/ML projects, services, and certifications.

## Overview

- **Hero Section:** Warm terracotta-brick accent palette (`#c85a2b` / `#e8904f`) matched to the portrait, subtle radial dot-grid backdrop, animated role typer, availability pill, and direct links to contact and project sections.
- **About Me:** Landscape developer workspace visual alongside my background as a Computer Science & Engineering graduate (8.97 CGPA) focused on full-stack development and AI/ML.
- **Core Services:** Dark surface cards highlighting **Full Stack Development**, **Prompt Engineering**, and **AI Development** with tech-stack tags.
- **Projects & Courses:**
  - **Featured Projects:** Always-visible project cards (mobile-friendly without hover-only hiding) covering the **Moon Light Travels** website and the **Lunar Lander (RL - Colab)** Deep Q-Network agent with an interactive video modal.
  - **Courses & Certifications:** Compact credential cards for Microsoft & LinkedIn, Infosys, and Internshala Trainings.
- **Contact Section:** Two-column layout with location/social links and a validated contact form ready to connect to a form backend.
- **Accessibility & UX:** Keyboard-accessible video modal (Escape and backdrop close), responsive mobile menu drawer, active navigation link tracking on scroll, `IntersectionObserver` scroll reveals, and `prefers-reduced-motion` support.

## Tech Stack

- **Markup & Styling:** HTML5, CSS3 (Custom Properties, Grid, Flexbox, responsive media queries)
- **Scripting:** Vanilla JavaScript (ES6+, `IntersectionObserver`)
- **Typography:** Plus Jakarta Sans & JetBrains Mono via Google Fonts
- **Icons:** Boxicons `2.1.4`

## Project Structure

```text
.
├── index.html
├── style.css
├── script.js
├── README.md
├── Image.jpg              # Hero portrait
├── src.webp               # About section workspace illustration
├── Logo.jpg               # Moon Light Travels project logo
├── images.jfif            # Lunar Lander preview thumbnail
├── lunar-lander.mp4       # Lunar Lander demo video (modal)
├── microsoft_PNG13.webp   # Microsoft certification logo
├── Infosys.webp           # Infosys certification logo
└── Internshala.webp       # Internshala certification logo
```

## Featured Projects

| Project | Description | Links |
| --- | --- | --- |
| **Moon Light Travels** | Custom responsive website for a local passenger transport business in Karaikal. | [Live Site](https://moonlighttravelskaraikal.on.drv.tw/) |
| **Lunar Lander (RL - Colab)** | Deep Q-Network reinforcement learning agent trained with OpenAI Gym in Google Colab, including an in-page video demo modal. | [Google Colab](https://colab.research.google.com/drive/1KApTLlEvy-NnNbMHqJBzdW6qMk6cCpoC?usp=sharing) |

## Courses & Certifications

- **Microsoft & LinkedIn** — Career Essentials in Generative AI
- **Infosys** — Principles of AI
- **Infosys** — AI Primer
- **Internshala Trainings** — Web Development (8 Weeks)

## Run Locally

Because the site uses only static files, no build step or package installation is needed.

1. Make sure all HTML, CSS, JS, image, and video files are in the same folder.
2. Open the folder with the **Live Server** extension in VS Code, **or** start a quick local server with Python:

   ```bash
   python -m http.server 8000
   ```

3. Open `http://localhost:8000` in your browser.

> **Note:** Keep the hero image saved as `Image.jpg` (or `.webp`) rather than `.HEIC`, since Chrome, Edge, and Firefox do not natively render HEIC images.

## Configuration

- **Contact Form Delivery:** By default, `#contact-form` runs client-side validation only (`action="#"`). To receive submissions via email, point the `action` attribute in `index.html` to a static form endpoint such as Formspree or Web3Forms.
- **Navigation & Social Links:** Update the GitHub URL in `index.html` (in the hero, contact section, and footer) to your public GitHub profile URL.
- **Adding a New Project:** Duplicate a `.project-card` block inside `.projects-grid` in `index.html` and place its thumbnail image in the project root folder.

## Deployment

This site can be hosted directly on **GitHub Pages**, **Netlify**, or **Vercel**:

- **GitHub Pages:** Push all files to a repository, open **Settings → Pages**, select the `main` branch and root (`/`) folder, and save.

## Connect

- **Location:** Karaikal, Puducherry, India
- **LinkedIn:** [hanu-rohan-0876b228b](https://www.linkedin.com/in/hanu-rohan-0876b228b/)
- **X:** [@HanuRohan2](https://x.com/HanuRohan2)
- **Instagram:** [@the_real__rohan](https://www.instagram.com/the_real__rohan/)

## License

© 2026 Hanu Rohan. All Rights Reserved.
