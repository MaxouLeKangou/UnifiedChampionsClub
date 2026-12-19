import { defineQuery } from 'groq'

export const legalPageQuery = defineQuery(`*[_type == "legalPage" && slug.current == $slug][0]{
  "title": coalesce(title, ""),
  "body": coalesce(body, []),
  updatedAt
}`)

export const legalPagesQuery = defineQuery(`*[_type == "legalPage" && defined(slug.current)]{
  "slug": slug.current,
  title,
  body
}`)
