# Gabriel Rodriguez — Portfolio

Static site: `index.html`, `styles.css`, `app.js`, `scene3d.js`, `assets/`. Works on GitHub Pages as-is.

## 1. Project videos
Every video is a plain tag in `index.html`, e.g.
`<div class="scr" data-label="VOLTERRA · desktop walkthrough" data-url="https://..."><video src="videos/volterra-desktop.mp4" preload="none" muted loop playsinline></video></div>`
To add or swap one: put the MP4 in `videos/` and change the `src`. Files the page expects:
volterra-desktop, volterra-mobile, valle-desktop, valle-mobile, virtual-office, jfresh, rsvp, photobooth,
elevate, artic-aire, pearlcare, ai-studio, concrete, mathingz (all `.mp4`).
Videos load and play only when they scroll near the screen. A missing file shows the branded placeholder
(logo, `data-label`, and a "View live site" button from `data-url`). Keep each MP4 under ~10 MB, H.264, no audio.

## 2. Free lead system (no GoHighLevel needed)
`apps-script/Code.gs` turns a Google Sheet into a mini CRM: it saves each enquiry, emails the lead an
instant reply, emails you an alert, and sends one follow-up after 2 days if the lead's Status is still "New".
Setup steps are at the bottom of `Code.gs`. When done, paste the Web app URL into `LEADS_URL` in `app.js`;
the contact section then shows "This form runs on a lead system I built".
Booking: set `BOOKING_URL` to a Google Calendar appointment schedule or Calendly link (both free).
If `LEADS_URL` is empty, the form falls back to EmailJS (template variables: name, email, business, phone, message, needs).

## Analytics (free)
- Google Analytics 4: analytics.google.com → Admin → Create property → Web stream with your site URL → copy the
  Measurement ID (G-XXXXXXX) into `GA_ID`.
- Microsoft Clarity: clarity.microsoft.com → New project → Settings → copy the Project ID into `CLARITY_ID`.
  Clarity shows heatmaps and recordings of how visitors scroll and where they leave.
The site sends these events: section_view, book_call_click, whatsapp_click, package_click, leak_check_cta,
outbound_click and generate_lead (form sent).

## 3. Testimonials
Add quotes to `TESTIMONIALS` in `app.js`. The section stays hidden until there is at least one.

## 4. Check before launch
- FAQ answers and package contents (`FAQ` and `PKG` in `app.js`) describe how you work. Edit anything that isn't true for you.
- Your photo: save as `assets/photo.jpg` (portrait, 4:5).
- `assets/og.png` is the preview image shown when the link is shared.

## SEO and blog (added Dec 2026)
- All page text now lives in index.html, so Google and AI assistants (ChatGPT, Claude, Perplexity) can read it.
  app.js only adds behaviour. Edit packages, FAQ, testimonials, experience, onboarding stages and layer text in index.html.
- If you edit an FAQ question, update the matching FAQPage block in <head> too.
- Blog: blog/index.html (list), one .html file per article, blog/blog.css, blog/feed.xml.
  New article: copy an article file, change the text, then add it to blog/index.html, the "From the blog"
  section in index.html, sitemap.xml and blog/feed.xml.
- Site address: every file uses https://gabrd.com/ (set by the CNAME file). If the domain changes,
  find & replace it in index.html, blog/*.html, sitemap.xml, robots.txt and blog/feed.xml.
