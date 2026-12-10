# Jomy T J — Professional Portfolio

Static site for GitHub Pages (repo: `Jomy-T-J/jomy-t-j.github.io`). Plain HTML, CSS and vanilla JS: no build step.

## Before you publish, add these files
| File | Used on |
|---|---|
| `assets/jomy_profile.jpg` | Home page hero photo (a "JTJ" monogram shows until it exists) |
| `0457_Sample_Guide_TJ_2026-27.doc.pdf` | Resources |
| `AS_Level_9239_Sample_Guide_TJ_2026-27.doc.pdf` | Resources |
| `A_Level_9239_Sample_Guide_TJ_2026-27.doc.pdf` | Resources |

Put the three PDFs in the site root (next to `index.html`).

## Structure
- 10 pages: index, experience, education, skills, achievements, certifications, testimonials, writing, resources, contact
- `css/style.css`, `css/theme.css`, `css/icons.css`: shared design (dark and light themes, icons)
- `css/jomy.css`: small additions specific to this site
- `js/main.js`: theme toggle, scroll animations, counters, footer quote
- `testimonials-media/`: redacted testimonial screenshots

## Deploy
Copy everything in this folder into the repo root, commit and push. GitHub Pages serves it at https://jomy-t-j.github.io/
