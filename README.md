# Sana Parvin — Portfolio

Personal portfolio website built with React and Vite. Features animated sections, interactive 3D backgrounds, and a clean dark UI.

## Tech Stack

| Layer | Libraries / Tools |
|---|---|
| Framework | React 19, Vite 8 |
| Styling | Tailwind CSS 3, PostCSS |
| Animation | Framer Motion, GSAP |
| 3D / Canvas | Three.js |
| Linting | ESLint 9 |

## Project Structure

```
src/
├── assets/          # Profile photo, resume PDF
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx         # Animated intro with LiquidEther background
│   ├── About.jsx
│   ├── Skills.jsx       # Skills grid with SpotlightCard hover effect
│   ├── Projects.jsx
│   ├── Experience.jsx   # Timeline view
│   ├── Contact.jsx      # Email / LinkedIn / GitHub cards
│   ├── Footer.jsx
│   ├── LiquidEther.jsx  # Three.js fluid background
│   └── SpotlightCard.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
public/
├── favicon.svg
├── favicon.png
└── icons.svg
```

## Sections

- **Hero** — Name, title, short bio, resume download, animated fluid background
- **About** — Personal summary, location, role, company, focus areas
- **Skills** — Frontend (Flutter, React, HTML, CSS, JS, SCSS, Bootstrap), Backend (Python), CMS (Strapi, WordPress), APIs, Tools (GitHub, GitLab, Postman, Figma, Storybook)
- **Projects** — Crochet Diary (Flutter), Portfolio (React/Vite/Tailwind), To Do App (Flutter)
- **Experience** — Timeline from Jun 2023 to present across Tarento Technologies and Safetech Global WLL
- **Contact** — Email, LinkedIn, GitHub

## Getting Started

```bash
npm install
npm run dev
```

| Script | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Contact

- Email: [sanaparveenin@gmail.com](mailto:sanaparveenin@gmail.com)
- LinkedIn: [sana-parvin-tv](https://www.linkedin.com/in/sana-parvin-tv/)
- GitHub: [sanaparvin](https://github.com/sanaparvin)
