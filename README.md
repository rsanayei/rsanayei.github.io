# rsanayei.github.io

Personal site of Reza (Rey) Sanayei. Plain Jekyll with a small custom theme — no framework CSS.

## Where things live

| What | File |
| --- | --- |
| Name, tagline, photo, social links | `_data/profile.yml` |
| Home "Selected work" | `_data/selected_work.yml` |
| All publications | `_data/publications.yml` |
| Experience | `_data/experience.yml` |
| About text | `about.md` |
| Education + Interests | `_data/about.yml` |
| CV link, site settings | `_config.yml` |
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
