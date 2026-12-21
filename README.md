# Han Yan's Academic Homepage

A static academic website hosted with GitHub Pages. The project uses Bootstrap, Marked, and js-yaml; no build step is required.

The content-driven structure follows <https://github.com/senli1073/academic-homepage-template>: `index.html` is an empty page skeleton, while JavaScript fills it from `contents/config.yml` and the section Markdown files.

## File guide

| Path | Purpose |
| --- | --- |
| `contents/config.yml` | Site title, navigation, complete hero, academic links, section headings, CV path, and footer |
| `contents/home.md` | Biography, education, research experience, and contact |
| `contents/research.md` | Three research themes |
| `contents/publications.md` | Selected publications only; links to external complete profiles |
| `contents/talks.md` | Invited and contributed talks |
| `index.html` | Empty HTML containers, static assets, and search/social metadata; normally no need to edit |
| `static/css/main.css` | Custom appearance and responsive layout |
| `static/css/styles.css` | Bootstrap framework; normally no need to edit |
| `static/js/scripts.js` | Reads YAML and Markdown, then builds the existing page layout |
| `static/assets/files/Han_Yan_CV.pdf` | Public PDF curriculum vitae |
| `static/assets/img/` | Portrait, background, and optional publication figures |

## Common updates

### Change the hero, navigation, or footer

Edit `contents/config.yml`, not `index.html`.

For example, the role, affiliation, and research summary are here:

```yaml
hero:
  role: Ph.D. Candidate in Astrophysics
  affiliation: Department of Astronomy & KIAA, Peking University
  summary: Lunar gravitational-wave detection, source dynamics, and planetary geophysics.
```

The same `hero` block contains the portrait and background paths, academic-profile links, and button labels. The `sections` list controls the section order, headings, icons, background classes, and navigation labels. The `cv` block provides one shared PDF path for the navigation, hero button, and footer.

The two fields `hero.name` and `footer.copyright` support small HTML fragments. Other ordinary labels are inserted as plain text.

### Update the biography, research, or talks

Edit the corresponding file in `contents/`. Standard Markdown links are supported. Small HTML blocks are used where a consistent card or timeline layout is helpful; keep the existing class names so that the CSS continues to apply.

Talks are grouped into invited and contributed sections. To add a talk, copy an existing `<article class="talk-item">` block and replace its title, event link, date, and location.

### Update selected publications

Edit `contents/publications.md`. Copy an entire `<article class="publication-item">...</article>` block, then update its badges, title, authors, venue, note, and links. The homepage intentionally contains selected publications only; NASA ADS, Google Scholar, and INSPIRE-HEP provide the complete external records.

To add an optional figure to a publication:

1. Put the image in `static/assets/img/publications/`, for example `tomography.jpg`.
2. Add this line inside the corresponding publication article, preferably before its badges:

   ```html
   <img class="publication-image" src="static/assets/img/publications/tomography.jpg" alt="A concise description of the figure">
   ```

3. Use an image that you own or have permission to publish. Keep descriptive alternative text.

No empty figure placeholder is shown when a publication has no image.

### Replace the CV

Replace `static/assets/files/Han_Yan_CV.pdf` with the new PDF while keeping the same filename. The navigation, hero button, and footer all use the shared path in `contents/config.yml`. There is deliberately no HTML version of the CV.

### Advanced metadata

Search, Open Graph, and structured Person metadata remain static in the `<head>` of `index.html`, following the reference template's approach. This lets crawlers read them without executing JavaScript. If the name, role, research topics, or profile URLs change substantially, update that metadata as well. No other routine page edit requires changing `index.html`.

## Local preview

Because content is loaded with `fetch()`, preview through a local web server rather than opening `index.html` with a `file://` URL.

From the repository root, run:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000/>. Stop the server with `Ctrl+C`.

## Publish

Commit and push changes to the `main` branch. GitHub Pages serves the repository directly; there is no compilation or deployment script.

Before publishing, check:

- The site loads without browser console errors.
- The hero, navigation, section headings, and footer match `contents/config.yml`.
- The CV link opens the latest PDF.
- Selected-publication and talk links are correct.
- Research links scroll to the intended selected publication.
- The layout remains usable at both desktop and mobile widths.
