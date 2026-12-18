# Firmo Web

Promotional website for **[Firmo](https://github.com/MarcoSanz12/Firmo)**, a free and open-source app to sign PDF documents by drawing your signature on your phone.

Built with [Astro](https://astro.build) (static output) and [Tailwind CSS](https://tailwindcss.com) v4, based on the Stitch designs in `mockups_stitch/`.

## Pages

| Route | Language | Content |
| --- | --- | --- |
| `/` | Spanish (default) | Landing page |
| `/privacidad/` | Spanish | Privacy policy |
| `/contacto/` | Spanish | Contact |
| `/en/` | English | Landing page |
| `/en/privacy/` | English | Privacy policy |
| `/en/contact/` | English | Contact |

The landing page has a hero with Google Play and GitHub links, features, how it works, a screenshot gallery, a privacy block and a footer. Every page has light/dark mode and an ES/EN switch.

## Structure

```
src/
├── config.ts            # Global links: Google Play, GitHub, contact email, version
├── i18n/
│   ├── es.ts            # All Spanish texts
│   ├── en.ts            # All English texts (same shape as es.ts)
│   └── index.ts         # Equivalent routes per language and section anchors
├── assets/
│   ├── firmo-icon.svg
│   └── screenshots/{es,en}/   # App screenshots (converted to WebP at build time)
├── components/          # Header, Footer, Home, Privacy, Contact, Icon, LangSwitch, Logo
├── layouts/Base.astro   # <head>, SEO (canonical, hreflang, Open Graph), theme
├── pages/               # index, privacidad, contacto, en/*, 404
└── styles/global.css    # Design tokens (colors, typography, spacing)
public/favicon.svg
```

## Notes

- **Texts:** every string lives in `src/i18n/es.ts` and `src/i18n/en.ts`. `en.ts` is typed against `es.ts`, so a missing key fails the type check.
- **Links and contact email:** `src/config.ts`.
- **Screenshots:** replace the PNGs in `src/assets/screenshots/es` and `.../en`, keeping the file names.
- **Icons:** Material Symbols inlined as SVG from `@material-symbols/svg-400`. To add one, import it in `src/components/Icon.astro`.
- **No third-party requests:** fonts (Inter via Fontsource) and icons are bundled. The site loads nothing from Google or other CDNs.
- **Contact form:** there is no backend. The form builds a `mailto:` link that opens the visitor's email app with the message ready.
- **Hosting:** `wrangler.jsonc` configures Cloudflare Workers to serve `dist/` as static assets, with `404.html` for unknown routes.
- **Domain:** `site` in `astro.config.mjs` sets the canonical and `hreflang` URLs.

## License

[MIT](LICENSE) © 2026 Marco Sanz Pérez
