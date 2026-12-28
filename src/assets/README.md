# Where to put your files

| Folder | What goes here |
| --- | --- |
| `src/assets/profile/` | Profile photos (hero polaroid, About page) |
| `src/assets/projects/thumbnails/` | One thumbnail per project card |
| `src/assets/projects/screenshots/` | Screenshots shown in project details |
| `src/assets/certificates/` | Certificate images |
| `src/assets/decor/` | Decorative fabric and floral textures |
| `public/cv/` | Your CV as a PDF, e.g. `public/cv/aprilia-melani-cv.pdf` |

After adding a file, point to it from the matching file in `src/data/`:

- `src/data/profile.ts` — name, bio, photo, CV, email and social links
- `src/data/skills.ts` — skill categories
- `src/data/projects.ts` — projects and their details
- `src/data/experience.ts` — Coding Camp gallery. Place 1.jpg, 2.jpg and 3.jpg in src/assets/coding-camp/
- `src/data/certificates.ts` — certificates

Anything left as `null` shows a gentle "to be added" note, and buttons
without a link are hidden or switched off — nothing links to an empty page.
