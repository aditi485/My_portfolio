# Aditi Tripathi — Portfolio

React + Vite, Tailwind CSS 3, Framer Motion, lucide-react.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Fill in before publishing

All copy lives in `src/data/content.js`. Empty values hide the matching link or button, so nothing points at an invented URL.

| What | Where |
| --- | --- |
| Email, LinkedIn, GitHub | `site.email`, `site.linkedin`, `site.github` |
| Resume | put `resume.pdf` in `public/`, then set `site.resume = "/resume.pdf"` |
| Project screenshots | put images in `public/projects/`, set `image: "/projects/name.png"` |
| Project links and tech | `projects[]` → `github`, `demo`, `tech` |
| Timeline | `timeline[]` (newest first) |

## Contact form

The form posts to a real service and never fakes success. Create an endpoint (for example a Formspree form), then add a `.env` file:

```
VITE_FORM_ENDPOINT=https://formspree.io/f/your-id
```

Until it is set, the Send button is disabled and the page says the form isn't connected.

## Structure

```
src/
  data/content.js       all editable content
  hooks/                useActiveSection (nav highlight)
  components/           one file per section + Reveal, SectionHeading
```
