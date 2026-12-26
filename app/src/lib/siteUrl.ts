// The address of the home page. On GitHub Pages the site lives in a folder
// (https://name.github.io/pantomime-extended/), not at the root of the domain.
// PUBLIC_URL is set when building, and is empty during development.
export const siteUrl = new URL(
  `${process.env.PUBLIC_URL || ""}/`,
  window.location.origin
).href

export const basePath = new URL(siteUrl).pathname
