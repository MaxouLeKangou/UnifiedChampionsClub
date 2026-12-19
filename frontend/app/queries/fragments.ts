/** Morceaux de projection GROQ partagés par plusieurs requêtes. */

export const imageFields = `{ "asset": asset._ref, crop, hotspot, "alt": coalesce(alt, "") }`

export const gameIdentityFields = `
  _id,
  "name": coalesce(name, ""),
  "slug": coalesce(slug.current, ""),
  "tone": coalesce(tone, "dark"),
  "isConcept": coalesce(isConcept, false)
`

export const productFields = `
  _id,
  "name": coalesce(name, ""),
  "slug": coalesce(slug.current, ""),
  "subtitle": coalesce(subtitle, ""),
  "sizes": coalesce(sizes, []),
  price,
  "status": coalesce(status, "soon"),
  modelPhoto${imageFields},
  detailPhoto${imageFields}
`
