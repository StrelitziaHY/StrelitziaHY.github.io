# Han Yan's Academic Homepage

A static academic website hosted with GitHub Pages. The project uses Bootstrap, Marked, and js-yaml; no build step is required.

The original structure follows the template at <https://github.com/senli1073/academic-homepage-template>.

## File guide

| Path | Purpose |
| --- | --- |
| `index.html` | Navigation, hero, section containers, metadata, and footer |
| `contents/config.yml` | Site title, hero text, and copyright |
| `contents/home.md` | Biography, education, research experience, and contact |
| `contents/research.md` | Three research themes |
| `contents/publications.md` | Selected publications only; links to external complete profiles |
| `contents/talks.md` | Invited and contributed talks |
| `static/css/main.css` | Custom appearance and responsive layout |
| `static/css/styles.css` | Bootstrap framework; normally no need to edit |
| `static/js/scripts.js` | Loads the YAML configuration and Markdown sections |
| `static/assets/files/Han_Yan_CV.pdf` | Public PDF curriculum vitae |
| `static/assets/img/` | Portrait, background, and optional publication figures |

## Common updates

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

Replace `static/assets/files/Han_Yan_CV.pdf` with the new PDF while keeping the same filename. The navigation, hero button, and footer all use this stable path. There is deliberately no HTML version of the CV.

### Change the hero or site title

Edit `contents/config.yml`. The portrait and background are referenced in `index.html`; replace the corresponding files in `static/assets/img/` or update their paths there.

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
- The CV link opens the latest PDF.
- Selected-publication and talk links are correct.
- The layout remains usable at both desktop and mobile widths.
