# rsanayei.com

Personal site of Reza (Rey) Sanayei — live at [rsanayei.com](https://rsanayei.com). Plain Jekyll with a small custom theme — no framework CSS.

Pushing to `main` builds and deploys to GitHub Pages (`.github/workflows/jekyll.yml`).

## Where things live

| What | File |
| --- | --- |
| Name, tagline, photo, social links | `_data/profile.yml` |
| Home "Selected work" | `_data/selected_work.yml` |
| All publications | `_data/publications.yml` |
| Experience | `_data/experience.yml` |
| About text | `about.md` |
| Education + Interests | `_data/about.yml` |
| CV (`assets/pdf/CV_RS.pdf`), site settings | `_config.yml` |
| Updates on the home page | `_data/updates.yml` |
| Favicon (static + animated) | `assets/site/favicon.*`, generator in `_theme/tools/` |
| Styles (dark default + light theme) | `assets/site/style.css` |
| Theme toggle, social dock | `assets/site/site.js` |
| Layouts / partials | `_theme/layouts`, `_theme/includes` |

## Blog (hidden)

Drafts go in `_content/_drafts/`. To launch: set `blog_enabled: true` in `_config.yml`,
remove `blog` from `exclude`, and add posts as `_content/_posts/YYYY-MM-DD-slug.md`.

## Run locally

```bash
bundle install
bundle exec jekyll serve
```
