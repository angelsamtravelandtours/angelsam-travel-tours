# AngelSam Travel & Tours

The production website for AngelSam Travel & Tours, built with React and Vite. It
includes 25 numbered offers, category filters, full poster previews, responsive
navigation, guest messages, and a WhatsApp quotation flow.

## Local development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
```

The project uses relative asset paths, so the same build works on the existing
GitHub Pages project URL and on a custom domain.

## Update an offer

1. Replace the matching numbered poster in `src/assets/posters/`.
2. Replace the matching card image in `src/assets/offer-covers/` when the artwork changes.
3. Update the title, rate, category, and summary in `src/data/services.js`.
4. Run `npm run build` before publishing.

Keep the numbers stable. Poster `17.webp`, for example, belongs to offer ID 17.

## Contact details

Business phone, email, WhatsApp, and office details live in
`src/data/contact.js`.

## GitHub Pages and a custom domain

The workflow in `.github/workflows/deploy.yml` publishes `dist` whenever changes
are pushed to `main`. After a domain is purchased, add it in the repository's
**Settings > Pages > Custom domain**, then copy GitHub's required DNS records into
Namecheap Advanced DNS. The production domain is `angelsamtravels.com`, declared in
`public/CNAME` so every production build preserves the GitHub Pages custom domain.

## Project structure

```text
src/
  assets/images/          Shared site photography
  assets/offer-covers/    Numbered card images
  assets/posters/         Numbered full package posters
  components/
  data/
  styles/
  App.jsx
  main.jsx
public/
  favicon.svg
```
