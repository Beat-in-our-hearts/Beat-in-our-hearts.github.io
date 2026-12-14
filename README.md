# Zuxing Lu — Academic Homepage

Personal academic homepage hosted on GitHub Pages: **[https://beat-in-our-hearts.github.io/](https://beat-in-our-hearts.github.io/)**

Built with zero-dependency static HTML, CSS, and JavaScript for fast loading and effortless maintenance.

## Structure

- `index.html` — Page content (About, News, Publications with BibTeX, Open Source, Education & Honors)
- `style.css` — Light/dark theme variables, typography, and responsive layout
- `script.js` — Theme switcher, publication topic filters, BibTeX accordion/copy, image lightbox, and email copy
- `assets/img/` — Portrait avatar (`avatar.jpg`) and paper teaser figures
- `assets/favicon.svg` — Site monogram icon

## Quick Maintenance Guide

1. **Update Email**: Search for `TODO` in `index.html` to update `data-user` / `data-domain` and the displayed email line.
2. **Add CV PDF**: Place your CV at `assets/cv.pdf` and uncomment the `CV` button block in `index.html`.
3. **Update Portrait**: Replace `assets/img/avatar.jpg` with any square high-resolution portrait photo.
4. **Add a New Paper**: Duplicate one `<article class="pub-card">` block in `index.html`, place the teaser image under `assets/img/`, and update the filter counts if desired.

## Local Preview

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
