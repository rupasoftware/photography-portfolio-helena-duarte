<h1 align="center">Helena Duarte — Photography</h1>

<p align="center">
  A responsive portfolio website for a photographer.
</p>

<p align="center">
  <a href="https://vuejs.org/"><img alt="Vue 3" src="https://img.shields.io/badge/Vue.js-3-4FC08D?logo=vuedotjs&logoColor=white"></a>
  <a href="https://vite.dev/"><img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white"></a>
  <a href="https://tailwindcss.com/"><img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white"></a>
  <a href="https://eslint.org/"><img alt="ESLint" src="https://img.shields.io/badge/Lint-ESLint-4B32C3?logo=eslint&logoColor=white"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" /></a>
  <a href="https://github.com/rupasoftware/photography-portfolio-helena-duarte/actions/workflows/ci.yml"><img src="https://github.com/rupasoftware/photography-portfolio-helena-duarte/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
</p>

---

## Overview

A responsive photography portfolio built with Vue 3 and Vite. It presents the photographer's work across portrait, wedding, editorial, and travel galleries, alongside biography, services, and contact information.

## Getting Started

Use Node.js `^22.18.0` or `>=24.12.0`, as specified in `package.json`.

```sh
npm ci
npm run dev
```

Vite prints the local development URL after the server starts.

## Features

- Vue Router pages for the homepage and `/gallery/:category` routes.
- Responsive layouts and image sources for desktop and smaller screens.
- WebP photographs with responsive image variants.
- Self-hosted Inter and Cormorant Garamond variable fonts.
- Accessible mobile navigation, keyboard skip link, and reduced-motion support.
- Client-side contact form validation.
- Vercel Web Analytics component enabled in production builds.

## Project Structure

| Path | Responsibility |
| --- | --- |
| `src/app/` | Site configuration, layout, and routing |
| `src/domains/` | Home, gallery, and contact features |
| `src/shared/` | Reusable components and Sass styles |
| `public/images/` | WebP photos organized by gallery and site content |

## Configuration

Tailwind utilities and theme directives use the CSS entry point. Shared application styles compile from `src/shared/styles/main.scss`.

WebP photographs are served from `public/images/`. Keep the gallery category and responsive filenames in sync with `src/domains/gallery/data/galleryData.js` and `src/app/config/siteConfig.js`. Run `touro optimize public/images --verify --quality 83` when adding new images. Set `VITE_SITE_URL` to the public HTTPS origin at build time to generate absolute social image URLs.

### Contact Form

The form validates its fields and displays a confirmation state. Email delivery is not connected yet. Add a form endpoint in `src/domains/contact/application/contactService.js` before using the site to receive inquiries.

## Build and Deployment

```sh
npm run build
npm run preview
```

The project builds to `dist/` and can be hosted as a static site. Configure the host to rewrite unknown paths to `/index.html` so direct visits to `/gallery/:category` load the Vue Router application.

Vercel Analytics is included for production builds. Enable Web Analytics in the Vercel project settings to collect analytics data.

## Development

```sh
npm run lint
npx playwright install chromium
npm run test:e2e
```

Run `npm run lint:fix` to apply automatic ESLint fixes. See the [changelog](CHANGELOG.md) for release history.

## License

[MIT License](LICENSE).

---

Maintained by [RUPA Software](https://github.com/rupasoftware).
