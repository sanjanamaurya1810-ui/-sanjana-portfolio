# Sanjana Maurya — Personal Portfolio

A modern, responsive personal portfolio website built with **React**, **Vite**, **Lucide Icons**, and modern CSS.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the local development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Easy Customization

All editable content lives in [`src/data/portfolioData.js`](./src/data/portfolioData.js):

- **Profile & Bio**: Update name, degree, specialization, college, location, or introduction text.
- **Projects**: Add a new object to the `projects` array with `id`, `name`, `status`, `category`, `description`, `tags`, `highlights`, and optional `repoUrl` / `demoUrl`.
- **Contact Links**: Update `contactEmail` and `contactDetails` for Email, LinkedIn, and GitHub.

## Project Structure

```text
├── index.html
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── Skills.jsx
│   │   └── Strengths.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
└── vite.config.js
```
