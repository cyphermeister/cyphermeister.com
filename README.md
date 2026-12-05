# Cyphermeister Website

Static website for [Cyphermeister LLC](https://cyphermeister.com). Cyphermeister secures AI systems and the software, infrastructure and cryptography around them: hands-on assessment, red teaming and practical policy.

## Tech Stack

- **Svelte 5 & SvelteKit**: Prerendered static site using `@sveltejs/adapter-static`.
- **Vite**: Build tool and local development server.
- **Vanilla CSS**: Custom styling in `src/app.css`.

## Development

```bash
npm install
npm run dev
```

## Validation & Building

```bash
npm run check
npm run build
```

Production builds output static files to `build/` and deploy to GitHub Pages on push to `main`.

## License

MIT
