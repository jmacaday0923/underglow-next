# How the Underglow site was built

This is the plain-language version, for anyone who asks "how did you make this, and how do I know it works?" Each part says what it is, how I built it, and how you can check it yourself.

Underglow is a concept. The clinic, prices and booking are made up. Nothing here claims real clients, real bookings or real results.

- Live site: https://underglow.johnmacaday.com
- Source code: this repository
- Design and case study: https://johnmacaday.com/work/underglow/

---

## The short version

I designed Underglow in Figma first: the layout, a style guide with colors, type and spacing, and a short film showing how the hero should move. Then I built it for real with Next.js, a popular framework for fast websites.

The finished site is a set of plain files that any web host can serve. There is no server program running in the background, so there is less to break, less to patch and almost nothing to pay for hosting. It runs on Hostinger, on a subdomain of my site.

The treatment list and prices can come from a WordPress site. A clinic edits a price in WordPress, presses Update, and the live site rebuilds itself within a few minutes. Nobody touches code.

---

## 1. The skin illustration

**What it is.** The drawing of skin layers in the hero and in the treatment finder: the surface, the epidermis with its cells, the dermis with collagen and hair follicles, the fat cells and the muscle fibers.

**How I made it.** The drawing is not a stock image or a traced picture. It is drawn by code. A small program in `src/lib/skin.ts` draws each layer as smooth curves, then scatters cells, strands and fibers inside it. It uses a fixed "seed", so it draws the same picture every time.

At build time it saves each layer as its own small SVG file. SVG is a format for drawings, so it stays sharp on any screen, from a phone to a 4K monitor.

**Why it matters to a client.** It means the art can change without a designer redrawing it. The layer depths, colors or density can change in one place. It also means the hero can animate each layer on its own, which a single flat image can't do.

**How to check it.** Zoom in on the hero as far as your browser goes. The edges stay crisp.

## 2. The hero animation

**What it is.** When the page loads, the skin layers rise into place, deepest first. Then a thin probe line travels down, and a label appears at each layer it passes.

**How I made it.** The timing comes straight from the motion spec in my Figma style guide:

- each layer rises over 1.25 seconds, 0.14 seconds after the one below it
- the probe takes 1.6 seconds to descend (1.4 seconds on phones)
- each label pops in as the probe reaches it

It is done with CSS only, the browser's own animation, so no animation library is downloaded.

**Accessibility.** If someone has "reduce motion" turned on in their phone or computer settings, the site skips the animation and shows the finished picture straight away. Some people get dizzy or sick from motion on screen, and this respects their choice.

**How to check it.** Turn on Reduce Motion (iPhone: Settings, Accessibility, Motion. Windows: Settings, Accessibility, Visual effects, Animation effects off). Reload the page. The picture appears without moving.

## 3. The treatment finder

**What it is.** The main feature. You pick what you'd like to change, such as "Lost volume". The illustration fades every other layer, the probe moves to the layer where that concern sits, and a panel shows the matching treatment: time in the clinic, downtime, how long it lasts and the price.

**How I made it.** The choices are real radio buttons, the same kind of control used in any form. That one decision means it works with a mouse, a finger, the keyboard (Tab to reach it, arrow keys to move) and screen readers, without extra work.

When the choice changes, the result panel is marked as a "live region", so a screen reader reads the new treatment aloud. The fading and the probe movement are done with CSS.

**How to check it.** Click into the finder and use only the arrow keys. Every option works, and you can always see which one has focus.

## 4. Prices and treatments come from data

**What it is.** The price list, grouped by skin layer, and the finder results.

**How I made it.** None of the prices are typed into the page. There is one list of treatments, and every place that shows a price reads from it. That means:

- one change updates the price list and the finder together, so they can't disagree
- the list can live in WordPress instead of in the code (see section 8)

## 5. Your first visit

**What it is.** A simple timeline of a first appointment: 10 minutes of questions, 15 minutes of looking at your skin, 20 minutes on a plan.

**How I made it.** The width of each bar is worked out from its minutes, so if a step changes from 15 to 20 minutes, the bar grows to match. On phones the layout switches to a stacked list so the labels never get squashed.

## 6. Booking

**What it is.** Pick a day and a time, and the button updates to say what you're booking, for example "Book Friday at 3:00 PM". After you book, you see a confirmation and can change the time.

**This is a demo.** The form says so. Nothing is sent and nothing is stored. In a real project this would connect to the clinic's booking system (for example Cliniko, Jane or Fresha) rather than a home-made one.

**How I made it.** The days and times are radio buttons in labeled groups. After you book, keyboard and screen reader focus moves to the confirmation, so a screen reader user hears "You're booked in" instead of being left on a button that has gone. "Change the time" sends focus back to the day you picked.

## 7. Built to be honest about being a demo

- A banner at the top of every page says it is a concept site by me and the clinic is fictional, with a link to the case study.
- The footer repeats it.
- The page tells search engines not to list it, in two ways: a tag in the page and a header the server sends. Nobody searching for a real clinic should land here.

## 8. The WordPress connection

**What it is.** The site can read its treatments and prices from a WordPress site. A clinic gets the WordPress editor it may already know, and visitors get a fast site that doesn't depend on WordPress staying up.

**How it works, step by step.**

1. Someone edits a treatment in WordPress and presses Update.
2. WordPress sends a short message to GitHub, where the code lives.
3. GitHub builds a fresh copy of the site, reading the latest treatments from WordPress.
4. The new copy goes live on Hostinger. This takes a few minutes.

**What happens when something goes wrong.** This is the part I'd want a client to ask about.

- If WordPress is down, or a treatment is missing its price or layer, the build stops and names the treatment and the field that's wrong.
- The live site is not touched. Visitors keep seeing the last good version.
- A broken connection can never publish an empty price list.

**How I tested it.**

- **Automatic tests** (`src/lib/wordpress.test.ts`) check that a treatment is read correctly, that a missing field gives a clear error naming it, that a wrong layer is refused, that special characters in titles come out right, and that the list is sorted by layer. These run on every change before anything is published.
- **A stand-in WordPress** (`scripts/mock-wordpress.mjs`) answers exactly like the real one. With it I checked that:
  - a changed price shows up on the built site
  - an unchanged price stays the same
  - a long list split across several pages is read in full
  - when WordPress is switched off, the build stops instead of publishing

**What's not done yet.** The WordPress version of Underglow is the next build. Until it exists, the live site uses the built-in treatment list. The connection is built and tested against the stand-in. It has not run against a live WordPress site yet.

## 9. Hosting and publishing

**What it is.** The site is a folder of finished files on Hostinger. There is no database and no server code, so there's nothing to hack and nothing to update every month.

**How a change goes live.**

1. I save the code to GitHub.
2. GitHub runs the checks: code style, type checks, the tests, then the build. If any check fails, nothing is published.
3. The finished files go to a separate branch, and Hostinger pulls them from there.

Every change is recorded in the history, so any version can be brought back.

**Server rules** (`public/.htaccess`):

- always use HTTPS
- show a proper "page not found" page
- tell search engines not to list the site
- let browsers keep files that never change, so return visits are faster

## 10. Speed and accessibility, measured

I measured the site with Lighthouse, Google's free audit tool, which is also built into Chrome.

**On the live site, with Google PageSpeed Insights, 19 December 2026 (desktop):**

| | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Desktop | 99 | 100 | 100 | 60 |

The first text and the largest text both appeared in 0.2 seconds, the page was never blocked from responding (0 ms), and nothing jumps around as it loads (layout shift 0).

**On a local copy served with compression like Hostinger's, same day:**

| | Performance | Accessibility | Best practices |
| --- | --- | --- | --- |
| Phone | 99 | 100 | 100 |
| Desktop | 100 | 100 | 100 |

On the phone test, the main text appeared in 0.8 seconds and the largest text was in place by 2.0 seconds. The whole page is about 256 KB. The live phone score from PageSpeed Insights will replace this table.

The SEO score is 60 on purpose. It is marked down for one reason only: the page asks not to be listed in search results, which is the point for a demo.

Scores move a little from run to run. You can run the same test yourself at https://pagespeed.web.dev with the address https://underglow.johnmacaday.com.

**One fix along the way.** My first phone score was 59. The illustration was written into the page itself, which made the page about 500 KB. I moved each layer into its own image file, which brought the page down to 65 KB. Then I measured again with compression on, the way the live server sends it.

**Other accessibility work:**

- every text and background color pair in the style guide meets the WCAG AA contrast level of 4.5 to 1. The closest pair, white on the epidermis purple, is 4.77 to 1
- a "Skip to content" link for keyboard users
- clear focus outlines on everything you can click
- headings in order, and labels on every group of choices
- buttons and choices large enough to tap

## 11. Fonts, colors and spacing

All design choices come from the Figma style guide and live in one file, `src/app/globals.css`:

- the colors, named after the skin layers
- the type sizes, which scale smoothly between phone and desktop
- the corner radius, spacing and the three animation curves

The fonts (Hedvig Letters Serif and Instrument Sans) are stored with the site rather than loaded from Google each time. That is faster, and no visitor data goes to Google.

## 12. Tools used

| Part | Tool |
| --- | --- |
| Design, style guide, motion | Figma |
| Framework | Next.js 16 and React 19 |
| Styling | Tailwind CSS 4 |
| Language | TypeScript |
| Tests | Node's built-in test runner |
| Code and automatic publishing | GitHub and GitHub Actions |
| Hosting | Hostinger |
| Content (optional) | WordPress with Advanced Custom Fields |
| Measuring | Lighthouse |

---

## Questions a client might ask

**Can I edit the content myself?**
Yes, through WordPress for treatments and prices. Page text lives in one file today. It can move into WordPress too if you need to change it often.

**What happens if WordPress breaks?**
The live site keeps working with the last good version. See section 8.

**What does hosting cost?**
Static files run on the cheapest shared hosting plan, and often on hosting you already pay for.

**Can it take real bookings?**
The booking here is a demo. For a real clinic I'd connect the clinic's existing booking system instead of building a new one.

**Who owns the code?**
You would. It lives in a GitHub repository that can be moved to your account, with the full history of every change.
