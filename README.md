# Qiyao Pan · Quarto website

Open `Quarto.Rproj` in RStudio, or open this folder in an editor. Each page has its own Markdown source. Quarto builds the navigation, listings, article pages, search index and feeds. There is no Hugo dependency.

## Local preview

Run this from the Quarto folder, then open the local address it prints. Press Control-C to stop the preview.

```sh
quarto preview --host 127.0.0.1 --port 4280
```

Run `quarto render` after adding, renaming or removing entries to refresh the complete site. Only edit source files. Quarto regenerates `_site/` and `.quarto/`. Both commands work locally. No deployment workflow is included.

## Where to edit

| Change | Source |
| --- | --- |
| Name, role, institution and social links | `_quarto.yml` under `person` |
| Menu, theme switch and search | `_quarto.yml` under `website.navbar`, `format.html.theme` and `website.search` |
| Introduction and link text | `index.qmd` |
| Homepage portrait | Set `image` in `index.qmd`. The circular crop has no border. Give a replacement image a different filename to skip the current illustration's transparency mask. |
| About portrait and Home link | Set `image` in `about/index.qmd` and `website.navbar.logo` in `_quarto.yml`. The CSS mask for `avatar.png` hides the outer white margin on both. |
| Favicon | Set `person.avatar` in `_quarto.yml`. |
| Light and dark themes | `_quarto.yml` under `format.html.theme` and the palette at the top of `assets/styles.css` |
| Biography and CV | `about/index.qmd` and `cv/index.qmd` |
| Contact message and Formspree ID | `contact/index.qmd` |
| Projects, teaching and posts | Each entry’s own `index.qmd` and images in `project/`, `teaching/` or `blog/` |
| Section introductions | `project/index.qmd`, `teaching/index.qmd`, `blog/index.qmd` |
| Typography, colors and spacing | `assets/styles.css` |
| Topic filters | `assets/site.js` |
| Shared HTML, listing templates and related links | `_layouts/` |

The public URL in `_quarto.yml` supplies feed and sharing metadata. The contact form retains the existing Formspree endpoint. Submitting it can send a real message even in preview.

## Add a project, course or post

1. Copy a folder from the same section. Choose a lowercase, hyphenated folder name for the new URL.
2. Edit the title, date (YYYY-MM-DD), author, description and image in its `index.qmd`. Keep the full date for sorting and feeds. Listings and article headers omit the author and date. Replace the body and images. Set `draft: true` to keep an unfinished entry out of a regular build.
3. Use `topics` in Blog and Teaching for the topic filters. Projects use `categories`. For a new project category or tag, copy a topic folder in `categories/` or `tags/`, update its title and add its link to that section’s index. Use a lowercase folder name with spaces replaced by hyphens.
4. Run `quarto render`. The Projects page shows the full collection. Each project folder also retains its original `featured-hex.png` as an alternative to `cover.svg`.

## Use R in an entry

The existing content renders with Quarto alone. For executable R, install R, knitr, rmarkdown and any packages used by the analysis. Add an R chunk to a post or project. Paths inside a chunk are relative to its page folder by default.

```{r}
#| echo: false
#| fig-cap: "A simple plot"
plot(1:10)
```

For an inline result, type `` `r sum(1:10)` `` in a paragraph. Use `quarto render blog/your-post/index.qmd` to test that entry. Then run a full build to refresh every dependent page.

## Design

The site uses locally hosted Red Hat Text for body text and navigation, Petrona for headings and the blue-green palette from the original Apéro theme. Quarto generates the navigation, color switch and search overlay. The page follows the system preference until a visitor chooses a mode, which Quarto remembers in the browser. The homepage generates the combined RSS feed without displaying a listing.

The section layouts draw on Silvia Canelón’s [homepage](https://silviacanelon.com/), [Blog](https://silviacanelon.com/blog/), [Talks](https://silviacanelon.com/talk/) and [Projects](https://silviacanelon.com/project/). The older Apéro assets remain available locally. See `assets/credits.txt` for attribution. The auxiliary pages in `form/` and `series/` preserve older URLs.
