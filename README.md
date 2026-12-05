# Amir Y. Game Portfolio

A plain HTML/CSS/JS site with no build step. Upload the contents of this folder to any static host: GitHub Pages, Netlify, Cloudflare Pages, or your own web server.

## Files
- `index.html`: Home page (title, demo reel, thumbnail links to every project, Softwares & Tools)
- `game-work.html`: game projects, level design, motion capture, Metahumans
- `personal-work.html`: 3D Art, 2D Art, Engineering
- `about.html`: About Me, Experience & Background, contact
- `css/style.css`: all styling (colors and fonts are at the top)
- `js/main.js`: shared header, footer, social links, Top button, image lightbox
- `assets/`: optimized images (`.webp`) and videos (`.mp4`)
- `resume.html`: resume page (opened in a new tab). It draws `AY-Resume.pdf` on the page and has a Download button

## Common edits
- **Demo reel:** `assets/video/demo-reel.mp4` with poster `demo-reel-poster.webp`, shown in `.reel-frame` on the Home page. To update it, replace those two files.
- **Social links / email:** edit the `SOCIALS` list and `EMAIL` at the top of `js/main.js`.
- **New project:** copy an `<article class="entry">` block in `game-work.html` or `personal-work.html`, give it a unique `id`, and add a matching thumbnail link on the Home page (thumbnails live in `assets/img/thumbs/`). Add `text-left` to put the text on the left, and use `frame-cyan` or `frame-pink` for the image borders.
- **Resume:** replace `AY-Resume.pdf` and keep the same filename.

## Publishing
The site is hosted on GitHub Pages from the `main` branch of `Amir-You/Amir-You.github.io`, at https://amir-you.github.io. To update it, commit your changes in this folder and `git push`; the live site refreshes within a minute or two.

## Preview locally
From the folder above this one, run `python serve.py 8080`, then open http://localhost:8080. (Python's plain `http.server` works too, but you can't scrub through videos with it.)
