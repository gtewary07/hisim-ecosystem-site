# HISIM Ecosystem site

Source for the HISIM Ecosystem website, built with Jekyll and published with GitHub Pages.
The HISIM repository stays authoritative; this site links to it.

- Live site: https://gtewary07.github.io/hisim-ecosystem-site/
- Site administrator: _name to be confirmed_
- Backup maintainer: _name to be confirmed_

## Editing content (no coding needed)

Every page is a plain Markdown file. Edit the text, save, and the site rebuilds.

| File | Page |
| --- | --- |
| `index.md` | Home |
| `get-started.md` | Get Started |
| `tools.md` | Tools |
| `news.md` | News (newest first; add a bullet at the top) |
| `contributors.md` | Contributors (faculty and students) |

Markdown cheat sheet:

| You type | You get |
| --- | --- |
| `## Heading` | A section heading with a small copper rule above it |
| `**bold**` and `*italic*` | **bold** and *italic* |
| `[text](https://example.org)` | A link |
| `- item` | A bullet list |
| `1. item` | A numbered list, shown as numbered cards (a two-column grid on the home page) |
| `\| a \| b \|` rows under `\| --- \| --- \|` | A table |
| `> note` | A highlighted callout |
| A line `{: .draft}` right under a `>` callout | A sand-colored "draft" callout; delete the whole callout before launch |
| `[Label](url){: .btn}` | A button |

The text at the top of each page, between the two `---` lines, is the page title and subtitle. Edit the words after the colon and leave the rest.

To edit on GitHub without installing anything, open the file in the repository and click the pencil icon, then "Commit changes".

## Site settings (`_config.yml`)

- `last_reviewed`: update when content changes.
- `header_pages`: the pages shown in the menu, in order.
- `hisim_url` and `repo_url`: used by links across the site.

## Preview locally (optional)

You need Ruby 3.x and Bundler. macOS ships an old Ruby, so install a current one (for example with `rbenv`).

```bash
bundle install
bundle exec jekyll serve
```

Open `http://127.0.0.1:4000/hisim-ecosystem-site/`. Stop with Ctrl+C.

## Publish

Every push to `main` rebuilds the site (Settings, Pages, "Deploy from a branch", `main`, `/ (root)`). Watch the Actions tab; a failed build leaves the previous version live.

## Before launch

- Delete every callout marked `{: .draft}` and replace each "To confirm" or "To fill" with approved content.
- Confirm governance, security wording and the content license with the leads.
- Check links and view the pages at phone width.

## Look and feel (for developers)

Layouts are in `_layouts/`, shared pieces in `_includes/`, colors and styles in `assets/main.scss` (the palette is at the top), and small behaviors (dark mode, menu, "On this page" side menu, fade-in, copy buttons) in `assets/js/site.js`.

The chiplet theme draws on figures from the HISIM paper:

| Piece | File | Based on |
| --- | --- | --- |
| Home hero illustration (3D stack, 2D chiplet, interposer, substrate) | `_includes/hero-art.html` | Fig. 1 |
| "Inside HISIM" four-engine diagram | `_includes/framework.html` | Fig. 3 |
| "From package to processing element" zoom strip | `_includes/hierarchy.html` | Fig. 4 |
| Chip drawing in each page header | `_includes/chip-deco.html` | Decorative |

Two lines in `index.md`, `{% include framework.html %}` and `{% include hierarchy.html %}`, place the diagrams. Leave them as they are when editing the text around them.

## Build environment

Record the output of `bundle exec github-pages versions` here after the first successful build.

```text
Not yet recorded.
```

## Public content warning

The repository and the published site are public. Publish only content the owners have approved, and keep unreleased or restricted material out of the repository, including its issues.
