/** Données structurées (schema.org) lues par les moteurs de recherche. */

interface Organization {
  name: string
  url: string
  description?: string
  logo: string
  links: (string | null | undefined)[]
}

export function organizationData({ name, url, description, logo, links }: Organization) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SportsOrganization',
    name,
    url,
    description,
    logo,
    'sameAs': links.filter(Boolean),
  }
}

/** Dans une balise « script », un « < » du contenu pourrait la refermer. */
export function toJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
