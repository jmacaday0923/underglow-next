# Underglow, Next.js build

A working build of Underglow, a website concept for a fictional skin clinic. The clinic, prices and booking are made up. The site says so at the top of every page and asks search engines not to list it.

- Live: https://underglow.johnmacaday.com
- Case study: https://johnmacaday.com/work/underglow/
- How it was built, in plain words: [docs/HOW-IT-WAS-BUILT.md](docs/HOW-IT-WAS-BUILT.md)

## Run it

Needs Node 22.6 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

| Script | What it does |
| --- | --- |
| `npm run build` | Draws the skin illustrations, then builds the static site into `out/` |
| `npm run preview` | Serves `out/` locally |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm test` | Tests for the WordPress connection |

## Where things live

| Path | What it is |
| --- | --- |
| `src/content/site.ts` | All page text |
| `src/content/treatments.ts` | The treatment list used when WordPress is not connected |
| `src/lib/skin.ts` | Draws the layered skin illustration |
| `src/lib/wordpress.ts` | Reads and checks treatments from the WordPress REST API |
| `src/components/` | One file per section of the page |
| `src/app/globals.css` | Colors, type sizes and animation timing from the style guide |
| `public/.htaccess` | Hostinger rules: noindex header, caching, HTTPS, 404 page |

## Content from WordPress (optional)

Set `WP_API_URL` to the WordPress site's address and the build reads the treatments from it:

```bash
WP_API_URL=https://underglow-wp.johnmacaday.com npm run build
```

If WordPress is down or a treatment is missing a field, the build stops with an error that names the treatment and the field. The live site keeps the last good version.

To try it without WordPress, run the stand-in API:

```bash
node scripts/mock-wordpress.mjs          # port 4400
WP_API_URL=http://localhost:4400 npm run build
```

### What the WordPress site needs

- A custom post type `treatment` with `show_in_rest` on and `rest_base` set to `treatments`.
- ACF fields, with "Show in REST API" on: `layer` (epidermis, dermis, fat or muscle), `concern`, `minutes`, `price`, `price_from` (true or false).
- For treatments that appear in the finder, also: `finder_concern`, `finder_summary`, `finder_depth`, `finder_downtime`, `finder_course_label`, `finder_course_value`, `finder_order`.
- Page order (`menu_order`) sets the order inside each layer.
- To rebuild on every save, a `save_post_treatment` hook that sends a POST to `https://api.github.com/repos/<owner>/underglow-next/dispatches` with the body `{"event_type":"content-updated"}`. Use a fine-grained GitHub token limited to this repository, with Contents set to read and write.

## Deploy to Hostinger

Every push to `main` runs `.github/workflows/deploy.yml`. It lints, type checks, tests and builds, then pushes the contents of `out/` to the `deploy` branch.

One-time setup on Hostinger:

1. Create the subdomain `underglow.johnmacaday.com`.
2. In Advanced, Git, add this repository with the branch `deploy`, and set the install path to the subdomain's folder.
3. Turn on auto deployment and copy the webhook URL into this repository's Settings, Webhooks, for push events.
4. Optional: add a repository variable `WP_API_URL` in Settings, Secrets and variables, Actions.

The workflow can also be started by hand from the Actions tab.
