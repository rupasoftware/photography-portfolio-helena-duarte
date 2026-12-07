# Architecture

## Overview

This project is a client-rendered Vue 3 single-page application built with Vite. Vue Router handles the home page, category galleries, and not-found route. The site copy and gallery records are kept in JavaScript data modules, while photographs are served as static WebP assets.

```mermaid
flowchart TD
    HTML[index.html] --> Entry[src/main.js]
    Entry --> App[src/app/App.vue]
    Entry --> Styles[shared/styles/main.css]
    App --> Router[app/router/index.js]
    Router --> Home[domains/home/pages/HomePage.vue]
    Router --> Category[domains/gallery/pages/GalleryCategoryPage.vue]
    Router --> NotFound[shared/pages/NotFoundPage.vue]

    Home --> Layout[SiteHeader and SiteFooter]
    Home --> HomeSections[Hero, gallery, about, services, contact]
    Category --> Gallery[domains/gallery/components/CategoryGallery.vue]

    SiteData[app/config/siteConfig.js] --> HomeSections
    GalleryData[domains/gallery/data/galleryData.js] --> HomeSections
    GalleryData --> Gallery
    ContactForm[domains/contact/components/ContactForm.vue] --> ContactService[domains/contact/application/contactService.js]
```

## Application startup and routing

- `index.html` supplies the document metadata and the `#app` mount point.
- `src/main.js` loads the self-hosted fonts, shared styles, and router, then mounts the Vue application.
- `src/app/App.vue` provides the skip link, renders the active route with `RouterView`, and mounts Vercel Analytics in production builds.
- `src/app/router/index.js` defines `/`, `/gallery/:category`, and a catch-all not-found route. Its scroll behavior restores saved positions, scrolls to hash targets, and returns new pages to the top.
- `src/domains/*/pages/` composes page-level layouts and updates document titles and descriptions for the active page.

Static hosts must rewrite unknown paths to `/index.html` for direct navigation to category routes to work.

## Components and data

- `src/app/layouts/components/` contains the site header and footer.
- `src/domains/home/` contains the homepage and its sections.
- `src/domains/gallery/` contains the category page, gallery UI, and photo data.
- `src/domains/contact/` contains the contact section, form, and validation flow.
- `src/shared/ui/` contains reusable UI components.

`src/app/config/siteConfig.js` stores the photographer profile, navigation, services, project types, and hero/about content. `src/domains/gallery/data/galleryData.js` stores category metadata, photo paths, alt text, captions, and intrinsic dimensions. Components read these modules directly; there is no global store.

## Contact form

`ContactForm.vue` collects and validates name, email, project type, and message. `src/domains/contact/application/contactService.js` performs the validation and returns the form state used to display errors or a confirmation. It does not send data to a server or email provider. Connect a form endpoint in the service before treating submissions as delivered inquiries.

## Image delivery

Photographs are served locally from `public/images/`, grouped by gallery category and site imagery. Image data modules reference full-size WebP files and their responsive variants.

```mermaid
flowchart LR
    Images[public/images/**/*.webp] --> Data[data modules provide src and srcset]
    Data --> Browser[img srcset and sizes]
```

Gallery entries use `getPhotoSrcSet()` to select responsive variants; hero and banner images declare their variants in site/page data. Keep asset paths aligned with the entries in `siteConfig.js` and `galleryData.js` when replacing or renaming photographs.

## Styling and assets

- Tailwind CSS 4 is processed by `@tailwindcss/vite` in `vite.config.js`.
- `src/shared/styles/main.css` imports Tailwind, design tokens, reset/base rules, typography, layout helpers, and utilities.
- `token.css` is the source for shared colors, typography, spacing, motion, and Tailwind theme aliases.
- Inter and Cormorant Garamond are loaded from Fontsource packages, so the site does not fetch fonts from an external font service at runtime.
- Lucide icons are imported from `@lucide/vue` where needed.

## Build and runtime integrations

- `npm run dev` starts the Vite development server.
- `npm run lint` and `npm run lint:fix` run ESLint.
- `npm run build` creates the static production bundle in `dist/`.
- `npm run preview` serves the production bundle locally.
- Vercel Analytics is mounted only when `import.meta.env.PROD` is true. Enable Web Analytics in Vercel project settings to collect production analytics.
- `package.json` declares supported Node versions as `^22.18.0 || >=24.12.0`.
