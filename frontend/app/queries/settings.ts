import { defineQuery } from 'groq'

import { imageFields } from './fragments'

export const settingsQuery = defineQuery(`*[_id == "siteSettings"][0]{
  "discordUrl": coalesce(discordUrl, ""),
  twitchUrl,
  instagramUrl,
  xUrl,
  contactEmail,
  "footerText": coalesce(footerText, ""),
  footerCredits,
  shopOpeningDate,
  defaultSeo{ title, description, ogImage${imageFields} }
}`)
