# Project Overview

* What the project does: Metal Products USA is a corporate/marketing website showcasing USA-made industrial storage tanks.
* Who it is for: Potential clients and partners in the energy, agriculture, fuel, and commercial industries looking for tank manufacturers.
* Main features: Product catalogs (Above Ground Tanks, Underground Tanks, Oil & Water Separators), company history, resources, FAQs, and a contact form for getting quotes.
* Business purpose: To serve as the primary digital presence, generate leads, and showcase the manufacturing capabilities of Metal Products USA.

# Tech Stack

* **Next.js 15 (App Router)**: Core React framework providing server-side rendering, routing, and excellent SEO capabilities.
* **React 19**: UI library for building interactive components.
* **Tailwind CSS v3**: Utility-first CSS framework for rapid and responsive UI styling.
* **TypeScript**: Provides static type checking for a safer and more robust developer experience.
* **Framer Motion**: Enables smooth, declarative animations across the site.
* **Lucide React & React Social Icons**: Used for scalable, customizable SVG icons.

# Getting Started

### Prerequisites

* Node.js (v20+ recommended)
* npm, yarn, pnpm, or bun

### Installation

Clone the repository and install dependencies:

```bash
npm install
```

### Environment Variables

Currently, the project does not require any environment variables to run locally. If API integrations (like form submissions) are added, create a `.env.local` file at the root.

### Running locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build commands

Create an optimized production build:

```bash
npm run build
```

### Deployment commands

Test the production build locally:

```bash
npm run start
```

# Project Structure

* `src/app/` → Next.js App Router containing all routes and pages (e.g., `home`, `about`, `contact`, `above-ground-tanks`).
* `src/components/` → Reusable UI components (e.g., `header.tsx`, `footer.tsx`, `contactForm.tsx`, `accordionFaqs.tsx`).
* `src/styles/` → Global styles and CSS variables.
* `public/` → Static assets like images and logos.

# Database

* **Database provider**: None
* **Main models/tables**: Not applicable
* **Important relationships**: Not applicable

*Note: The project is currently a static marketing site.*

# Authentication

* **How authentication works**: None
* **User roles and permissions**: Not applicable (public-facing site).

# Key Features

### Product Pages
* **Purpose**: Showcase the various tanks manufactured (Above Ground, Underground, Separators).
* **Important files**: `src/app/above-ground-tanks/`, `src/app/underground-tanks/`, `src/app/oil-and-water-separator/`
* **How it works**: Statically rendered pages providing details, specifications, and SEO value for each product category.

### Contact / Get Quote
* **Purpose**: Allow visitors to request quotes and get in touch.
* **Important files**: `src/components/contactForm.tsx`, `src/app/contact/page.tsx`
* **How it works**: A client-side form component capturing user input to generate business leads.

### FAQ Section
* **Purpose**: Answer common customer queries to build trust.
* **Important files**: `src/components/accordionFaqs.tsx`, `src/app/home/sections/faqsection.tsx`
* **How it works**: Uses an accordion UI to display questions and answers interactively.

# Third-Party Services

* **Vercel Analytics (`@vercel/analytics`)**: Used for lightweight, privacy-friendly visitor tracking and site analytics.

# Deployment

* **Hosting provider**: Vercel (Recommended)
* **Environment setup**: Connect the GitHub repository to a Vercel project. Default Next.js settings apply automatically.
* **Production deployment process**: Pushing to the `main` branch automatically triggers a new production build and deployment.

# Common Tasks

### Add a page
Create a new folder inside `src/app/` with your desired route name, and add a `page.tsx` file inside it. For example, `src/app/services/page.tsx` will be accessible at `/services`.

### Add a database model
Currently not applicable. If a database is introduced, set up an ORM like Prisma and define your models there.

### Add an API route
Create a `route.ts` file inside an `api/` folder in `src/app/`. For example, `src/app/api/contact/route.ts`.

### Deploy changes
Commit your code and push to the `main` branch. Vercel will auto-deploy the changes.

# Known Issues & Technical Debt

* **Form Submissions**: Ensure `contactForm.tsx` is properly integrated with a backend service (like Resend or Formspree) so leads aren't lost.
* **Hardcoded Content**: Much of the product data and FAQs are currently hardcoded. A future enhancement could involve migrating this to a Headless CMS for easier updates by the marketing team.

# Notes for Future Developers

* **Important design decisions**: The site relies heavily on Tailwind CSS and Framer Motion. Maintain the premium, corporate look by keeping animations smooth and subtle.
* **Things to be careful with**: The global navigation in `header.tsx` is complex due to sticky positioning and dropdowns. Test mobile and desktop views carefully when modifying it.
* **Areas that need refactoring**: As the component library grows, consider organizing `src/components/` into subfolders (e.g., `ui`, `sections`, `forms`) for better maintainability.
---

## Enterprise Handover & Emergency Continuity

> **Bus Factor = 1 Continuity Appendix** — Preserved original documentation above; added quick operational recovery details below for **Enterprise** (`/docs`).

- **GitHub Org / Repo:** https://github.com/the-apec-group/metalproducts (Branch: `feat/argon-5-pillar-audit-remediation`)
- **Hosting / Rollback:** Deployed on Vercel (`graphics02s-projects`). To roll back a bad release immediately, use **Enterprise → Overview → Vercel Deployment Radar → Rollback** or **Vercel → Deployments → Instant Rollback**.
- **Admin Logins:** Check **Enterprise → Admin Vault** (`/vault`) for any admin portal, database, or third-party credentials (requires the offline Vault Master Passphrase).
- **Uptime & Security:** Monitored automatically via **Enterprise → Traffic & Security** (`/security`) and **Incidents** (`/incidents`).
