# Nicolas Santana Lopes — Personal portfolio

A minimalist portfolio in black, white, and gray, with bold DM Sans typography. This is the complete source: plain HTML, CSS, and JavaScript. No framework, package installation, or build step is needed.

## Open the website

Extract this ZIP first. Open `dist/index.html` in your browser to view the site.

For a local server, install Node.js if needed, open a terminal in this folder, and run:

```sh
node preview.mjs
```

Visit http://127.0.0.1:4173. Stop the server with Ctrl+C. If that port is already in use, close the previous preview or change `4173` in `preview.mjs`.

Save your edits and refresh the browser to see changes.

## Files

```text
nicolas-portfolio/
├── dist/
│   ├── index.html    Header, sidebar, footer, and font import
│   ├── app.js        Text and HTML for all five pages
│   ├── styles.css    Colors, typography, spacing, and mobile layout
│   └── favicon.svg   Small icon shown in the browser tab
├── preview.mjs       Optional local preview server
└── README.md         This guide
```

The `dist` folder contains the actual editable website, not generated files.

## Change your text

Open `dist/app.js`. The `pages` object near the top contains five entries:

| Entry | Page |
| --- | --- |
| `story` | My story |
| `person` | The person |
| `skills` | Skills & learning |
| `experience` | Experience |
| `projects` | Selected projects |

Each entry has:

- `label`: the browser-tab title for that page.
- `number`: the page number shown above the heading.
- `heading`: the large heading.
- `lede`: the short introduction under the heading.
- `body`: the page content, written in HTML between backticks.

For your biography, find `Biography coming soon.` and replace it with your text. Add more paragraphs with `<p class="body-copy">Your next paragraph.</p>`.

Keep the HTML tags, quotes, commas, and backticks intact. For an apostrophe inside a single-quoted JavaScript string, use double quotes around the string, such as `heading: "I'm Nicolas.",`. Inside a backtick block, escape a literal backtick with a backslash. Use `&amp;` for a literal ampersand in HTML and `&lt;` for a literal less-than sign.

The sample content is placeholder text, not a verified biography. Replace it with your actual background, skills, employers, and projects.

## Add your email

In `dist/index.html`, replace the entire footer element beginning `<span class="footer-email">` with:

```html
<a class="footer-email" href="mailto:your@email.com">
  <span class="mail-icon" aria-hidden="true">✉</span>
  your@email.com
</a>
```

Replace both copies of `your@email.com` with your real address.

## Add a project link

In the `projects` entry of `dist/app.js`, replace the placeholder project title and description. Add a link inside that project's `<div>`, after its description:

```html
<a class="text-link" href="https://github.com/YOUR-USERNAME/YOUR-REPOSITORY">
  View repository <span aria-hidden="true">↗</span>
</a>
```

Replace the example URL with your repository URL. Copy a complete `<section class="project-row">...</section>` to add another project and update its number.

## Change colors and fonts

Open `dist/styles.css`. The `:root` block at the beginning defines the main colors and font:

- `--bg`: page background.
- `--ink`: primary text.
- `--muted`: secondary labels.
- `--line`: borders and dividers.
- `--soft`: selected navigation background.
- `--sans`: the font family.

Some smaller elements have their own gray colors further down the stylesheet.

The `.page-heading` rule controls heading size and weight. The current weight is `700` (bold). Media queries near the end adapt the layout for smaller screens and may override earlier rules.

DM Sans is loaded from Google Fonts in `dist/index.html`; Arial and the browser's sans-serif font are fallbacks. To change the font, update both that font link and `--sans`.

## Change navigation labels

Edit the visible link text in `dist/index.html`, then update the corresponding `label` in `dist/app.js` if desired. Keep `href` and `data-page` aligned with the page entry names (`story`, `person`, `skills`, `experience`, and `projects`).

Navigation uses URL hashes such as `#projects`, so the pages work on a static host and in GitHub repository subdirectories.

## Publish the site

Only the four files inside `dist/` need to be hosted. For GitHub Pages, deploy that folder's contents as the site's publishing root. You can also copy those four files to the publishing folder of an existing static website. Keep them together so relative links continue working.

This source ZIP is independent of Sites hosting and contains no account credentials or hosting configuration. It does not publish anything automatically.

## After editing

- Save files as UTF-8 to preserve accents and symbols.
- Refresh the browser and click through all five pages.
- Resize the window to check the mobile layout.
- Check that your email and project links go to the right places.
- If a page is blank, check for a missing quote, backtick, comma, or HTML tag in `app.js`.
