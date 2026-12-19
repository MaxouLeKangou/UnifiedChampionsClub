import { defineQuery } from 'groq'

import { gameIdentityFields, imageFields } from './fragments'

export const gamePageQuery = defineQuery(`{
  "game": *[_type == "game" && slug.current == $slug][0]{
    ${gameIdentityFields},
    "verticalWord": coalesce(verticalWord, ""),
    "handTag": coalesce(handTag, ""),
    "keyArtFocus": { "x": coalesce(keyArtFocus.x, 50), "y": coalesce(keyArtFocus.y, 50) },
    keyVisual{ desktop${imageFields}, mobile${imageFields}, "alt": coalesce(alt, "") },
    "scene": {
      "desktop": coalesce(sceneImage.desktop, layers.desktop.bg)${imageFields},
      "mobile": coalesce(sceneImage.mobile, layers.mobile.bg)${imageFields}
    },
    seo{ ogImage${imageFields} },
    "squads": *[_type == "squad" && game._ref == ^._id] | order(orderRank){
      _id,
      "slug": coalesce(slug.current, ""),
      "prefix": coalesce(prefix, ""),
      "name": coalesce(name, ""),
      level,
      // Une personne sans accord écrit n'est ni nommée ni montrée.
      "players": *[_type == "player" && squad._ref == ^._id && imageConsent == true] | order(orderRank){
        _id,
        "nickname": coalesce(nickname, ""),
        role,
        portrait${imageFields}
      },
      "nextMatch": *[_type == "match" && squad._ref == ^._id && dateTime(startsAt) > dateTime(now())] | order(startsAt asc)[0]{
        "startsAt": coalesce(startsAt, ""),
        "opponent": coalesce(opponent, "")
      }
    }
  },
  "otherGames": *[_type == "game" && defined(slug.current) && slug.current != $slug] | order(orderRank){
    _id,
    "name": coalesce(name, ""),
    "slug": coalesce(slug.current, "")
  }
}`)
