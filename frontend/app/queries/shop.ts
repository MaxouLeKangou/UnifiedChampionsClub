import { defineQuery } from 'groq'

import { productFields } from './fragments'

export const productsQuery = defineQuery(`{
  "products": *[_type == "product" && defined(slug.current)] | order(orderRank){ ${productFields} },
  "shopSection": *[_id == "homepage"][0].shopSection{
    "title": coalesce(title, ""),
    "accent": coalesce(accent, ""),
    subtitle,
    note,
    announcement
  }
}`)

export const productQuery = defineQuery(`*[_type == "product" && slug.current == $slug][0]{ ${productFields} }`)
