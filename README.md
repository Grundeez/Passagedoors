# passagedoors.com

Static website for **Passage Doors Entertainment** and **LIL-Θ (Lilith), Ghosts in the Republic** by S. Stuart Richardson, with its official soundtrack. Hosted on GitHub Pages. There is no build step: the HTML, CSS and image files are served as-is.

## Layout

| Path | Page |
|---|---|
| `/` (`index.html`) | Passage Doors front page with the Books & Music grid |
| `/lilith/` | LIL-Θ (Lilith) main book page: synopsis, trilogy, excerpt, order links, soundtrack and podcast teasers |
| `/lilith/soundtrack.html` | 13 tracks with YouTube videos, downloads, credits |
| `/lilith/booklet.html` | Page-turning lyrics booklet (StPageFlip, vendored in assets/vendor) |
| `/lilith/podcast.html` | Deep Dive with Alana & Jared podcast episodes |
| `/lilith/author.html` | Author bio and socials |
| `/fiddle-crab-dance/` | The Fiddle Crab Dance children's book page |
| `assets/` | Shared CSS, JS, logo, favicon |
| `CNAME` | Custom domain (passagedoors.com) |
| `sitemap.xml`, `robots.txt` | Search engine files |

## Downloads

Album files are **not** stored in this repo. They're attached to the GitHub Release `soundtrack-v1` with these exact file names, which the Soundtrack page links to:

- `Lilith-Soundtrack-MP3.1.zip`
- `Lilith-Soundtrack-Booklet.3.pdf`
- `Lilith-Soundtrack-Full-Album.1.mp4`

## Placeholders

Anything still to be provided is marked with a dashed orange **PLACEHOLDER** box on the page. Search the HTML for `class="placeholder"` to find them.

## Adding a new book or album

Copy the `lilith/` folder pattern into a new folder, such as `/newbook/`, and add a card for it to the `.works` grid in `index.html`.
