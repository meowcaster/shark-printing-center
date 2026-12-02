# Shark Printing Center website (مركز شارك للطباعة)

Arabic-first (with English at `/en`) website for Shark Printing Center, 3 branches in Port Fouad.

- **Live preview:** https://meowcaster.github.io/shark-printing-center/
- **Business details** (name, branches, phones, hours, services, prices, FAQs): `src/data/business.ts`
- **Open questions before launch:** `TODO-CONFIRM.md`

## Run locally

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # static site in ./dist
```

Every push to `main` rebuilds and publishes the site through GitHub Actions (`.github/workflows/deploy.yml`).

Built on [AstroWind](https://github.com/arthelokyo/astrowind) (MIT, see `LICENSE.md`) with Astro and Tailwind CSS.
