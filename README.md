# Alavudeen Ahamed – AI / ML Engineer Portfolio

Personal portfolio with case studies and demo videos for my AI/ML projects: agents, RAG and hybrid search, LLM evaluation, research, cloud and analytics.

**Stack:** React 18, TypeScript, Vite, Tailwind CSS, React Router. Deployed on Netlify.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Edit content

All content lives in `src/data/`:

- `projects.ts` – case studies; the `PRIORITY` list sets the display order (first 3 are featured)
- `journey.ts` – experience, education and certifications
- `profile.ts` – name, intro, stats, contact links
- `skills.ts` – skill groups and the "What I build" cards

Project media goes in `public/media/projects/<slug>/` (`demo.mp4`, `preview.mp4`, `poster.webp`).

## Contact form

Set `VITE_WEB3FORMS_KEY` (see `.env.example`) locally and in Netlify's environment variables. Without it the form opens the visitor's email app.
