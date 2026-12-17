# Personal Portfolio

A futuristic, responsive developer portfolio built with React, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Prerequisites

- Node.js 18 or newer
- npm

## Run the project

From the project root (`C:\Users\HP\Personal-portfolio`):

```powershell
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## Build for production

```powershell
npm run build
```

The production files are created in the `dist` folder.

## Preview the production build

```powershell
npm run preview
```

## Customize portfolio content

Update the personal details, skills, projects, and learning items in:

- `src/data/portfolio.ts`

The resume PDF is stored at `public/Anjana_magdum_resume.pdf`. Replace that file to update your resume; `resumeUrl` in `src/data/portfolio.ts` points to it.

The background-removed profile photo is `public/profile-photo-transparent.png`. Replace it to update your photo; `profilePhotoUrl` in `src/data/portfolio.ts` points to it.