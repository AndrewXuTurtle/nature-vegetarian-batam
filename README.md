# Nature Vegetarian Restaurant — Website

Custom static website for **Nature Vegetarian Restaurant**, a Chinese-Indonesian vegetarian restaurant in Lubuk Baja, Batam. Established 2009.

## Stack
- Vanilla HTML + CSS + JS. No framework, no build step.
- Google Fonts (Playfair Display + Inter)
- Static — can be hosted on GitHub Pages, Netlify, Vercel, or any web server.

## Local preview
```bash
cd ~/.openclaw/workspace/projects/nature-vegetarian
python3 -m http.server 8080
# open http://localhost:8080
```

Or just double-click `index.html` (the contact form mailto + map embed still work without a server).

## Pages
- `index.html` — hero, story, signature dishes, visit info
- `menu.html` — full menu (appetizers, soups, mains, rice & noodles, vegetables, dim sum, drinks, desserts)
- `about.html` — story, philosophy, three principles
- `gallery.html` — photo grid with lightbox
- `contact.html` — address, hours, phone, WhatsApp, Google Maps embed, contact form

## Confirmed facts (verified June 2026)
| Fact | Source |
|---|---|
| Name: Nature Vegetarian Restaurant (大自然美蔬食馆) | berkunjungi batam, abillion, trip.com, allabout.events |
| Address: Komplek Ruko Baloi Kusuma Indah, Blok A No. 1–2, Jl. Bunga Raya, Batu Selicin, Lubuk Baja, Batam 29444 | berkunjungi batam, allabout.events |
| Mobile/WA: +62 811-6915-550 | berkunjungi batam, abillion, trip.com |
| Landline: +62 778-720-5550 | allabout.events |
| Hours: Mon–Sun 10.00–15.00, Mon–Sat 17.00–21.00 | allabout.events |
| Established 2009 | berkunjungi batam, abillion |
| Cuisine: Chinese-Indonesian vegetarian (ovo/lacto, vegan on request) | HappyCow, allabout.events |

## Unconfirmed / placeholder content
- **Menu prices**: indicative only, based on typical pricing for this cuisine tier in Batam. Must be confirmed with client before publishing live.
- **Email `hello@naturevegetarian-batam.id`**: placeholder. Confirm or replace with the actual business email.
- **All photographs**: AI-generated placeholders (no real public photos found from listings/social). Real photos from the client should replace these.
- **Hours for Sunday evening**: inferred closed (typical for the area). Confirm.

See `CREDITS.md` for image attribution.

## Deployment
The site is fully static. To put it on GitHub Pages:

```bash
cd ~/.openclaw/workspace/projects/nature-vegetarian
git init
git add .
git commit -m "Initial site"
gh repo create nature-vegetarian-batam --public --source=. --remote=origin --push
gh api -X POST /repos/OWNER/nature-vegetarian-batam/pages \
  -f source[branch]=main -f source[path]=/
```

Replace `OWNER` with the GitHub org/user.

## Next actions for the client
1. Confirm or correct all menu items and prices.
2. Provide the official business email.
3. Provide 5–10 real photographs of dishes, interior, and the storefront.
4. Confirm or correct opening hours (especially Sunday evening).
5. Add a TripAdvisor / Google Maps / HappyCow link from the official social profiles (none found in research).
