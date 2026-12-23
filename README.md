# M. Ziyad Ahmad — Developer Portfolio

Personal editorial developer portfolio built with React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, and Lucide React.

## Verified Sections
- **Hero & Navigation** — Editorial display typography, live IST clock, animated mobile menu, and magnetic CTAs.
- **About** — Verified background, academic standing, and live GitHub repository count.
- **Experience** — Dexaz (`2025–2026`, Project Developer Intern) and CodeTech IT Solutions (Full Stack Development Intern — dates omitted as unverified).
- **Projects** — Curated directly from [`github.com/ZIYADAHMAD17`](https://github.com/ZIYADAHMAD17), led by the **Relata-CRM** featured case study with interactive architecture preview (`https://relata-crm.vercel.app/`).
- **Skills** — Interactive evidence-mapped skill matrix (no fabricated percentages).
- **Education** — B. S. Abdur Rahman Crescent Institute of Science and Technology (2024–2028 Expected).
- **Certifications** — Searchable & filterable gallery of 8 unique verified credentials (duplicate Linux Training excluded).
- **Contact** — Validated form supporting `VITE_CONTACT_ENDPOINT` (Formspree / Web3Forms) with honest `mailto:` fallback when unconfigured.

## Adding Original Certificate PDFs
Place the original certificate PDFs in `public/certificates/` using the filenames listed in [`public/certificates/README.md`](./public/certificates/README.md). The Certificate Modal automatically detects each PDF and renders an embedded full-page preview with a download link.

## Configuring Contact Form Backend (Optional)
Copy `.env.example` to `.env` and set `VITE_CONTACT_ENDPOINT` to your Formspree or Web3Forms endpoint. When unset, the form validates input and opens a pre-filled email draft to `ziyadfayaad@gmail.com`.

## Development & Deployment
```bash
npm install
npm run dev
npm run build
```
Includes `vercel.json` for zero-config Vercel deployment.

