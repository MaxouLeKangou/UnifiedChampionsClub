import { defineQuery } from 'groq'

/** Adresses des pages qui existent pour chaque document, pour la revalidation. */
export const pageSlugsQuery = defineQuery(`{
  "games": *[_type == "game" && defined(slug.current)].slug.current,
  "products": *[_type == "product" && defined(slug.current)].slug.current
}`)
