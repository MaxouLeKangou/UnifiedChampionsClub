import { defineQuery } from 'groq'

import { gameIdentityFields, imageFields, productFields } from './fragments'

const headingFields = `"title": coalesce(title, ""), "accent": coalesce(accent, "")`

const layerFields = `{
  bg${imageFields},
  bgc${imageFields},
  mid${imageFields},
  fg${imageFields},
  fgc${imageFields}
}`

export const landingQuery = defineQuery(`{
  "homepage": *[_id == "homepage"][0]{
    hero{
      "wallWord": coalesce(wallWord, ""),
      "title": coalesce(title, ""),
      "accent": coalesce(accent, ""),
      "titleEnd": coalesce(titleEnd, ""),
      "handTag": coalesce(handTag, ""),
      "bandWords": coalesce(bandWords, []),
      image${imageFields},
      imageMobile${imageFields}
    },
    newsSection{ ${headingFields}, subtitle, note },
    teamsHeading{ ${headingFields} },
    teamsSubtitle,
    teamsNote,
    shopSection{ ${headingFields}, subtitle, note, announcement },
    gameDay{ "title": coalesce(title, ""), tagline, handTag, image${imageFields} },
    club{ ${headingFields}, "paragraphs": coalesce(paragraphs, []), caption, image${imageFields} },
    "stats": coalesce(stats[]{ _key, "source": coalesce(source, "manual"), value, "label": coalesce(label, ""), "icon": coalesce(icon, "trophy") }, []),
    join{ ${headingFields}, text, handTag },
    "sectionOrder": coalesce(sectionOrder, ["news", "teams", "shop", "gameDay", "club", "join"])
  },
  "games": *[_type == "game" && defined(slug.current)] | order(orderRank){
    ${gameIdentityFields},
    "verticalWord": coalesce(verticalWord, ""),
    "handTag": coalesce(handTag, ""),
    "wordSide": coalesce(wordSide, "right"),
    "wordScale": coalesce(wordScale, 28),
    "tagPosition": coalesce(tagPosition, "topLeft"),
    layers{ desktop${layerFields}, mobile${layerFields} },
    "squads": *[_type == "squad" && game._ref == ^._id] | order(orderRank){
      _id,
      "name": coalesce(prefix + " ", "") + coalesce(name, "")
    }
  },
  "news": *[_type == "news" && status != "finished" && (!defined(expiresAt) || dateTime(expiresAt) > dateTime(now()))]
    | order(publishedAt desc)[0...12]{
    _id,
    "title": coalesce(title, ""),
    "kind": coalesce(kind, "event"),
    "status": coalesce(status, "upcoming"),
    "featured": coalesce(featured, false),
    eventDate,
    deadline,
    summary,
    handTag,
    ctaLabel,
    ctaUrl,
    publishedAt
  },
  "matches": *[_type == "match" && dateTime(startsAt) > dateTime(now())] | order(startsAt asc){
    _id,
    "startsAt": coalesce(startsAt, ""),
    "opponent": coalesce(opponent, ""),
    streamUrl,
    "gameId": squad->game._ref,
    "gameName": coalesce(squad->game->name, "")
  },
  "products": *[$shopEnabled && _type == "product" && defined(slug.current)] | order(orderRank){ ${productFields} }
}`)
