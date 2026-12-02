// Loads the supplied brand SVGs by URL. Using a glob (not static imports) means
// the app still runs if a file is missing — components fall back to plain text.
const files = import.meta.glob('../../assets/brand/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});

const pick = (name) => files[`../../assets/brand/${name}`] ?? null;

export const brandAssets = {
  logo: pick('outsole-logo.svg'),
  logoLight: pick('outsole-logo-light.svg'),
  mark: pick('outsole-mark.svg'),
};

if (import.meta.env.DEV) {
  Object.entries(brandAssets)
    .filter(([, url]) => !url)
    .forEach(([name]) => console.warn(`[OUTSOLE] Brand asset "${name}" not found in src/assets/brand/`));
}
