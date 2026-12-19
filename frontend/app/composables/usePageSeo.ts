import { stegaClean } from '@sanity/client/stega'
import type { ImageField } from '~/types/content'

export const siteName = 'Unified Champions Club'

interface PageSeo {
  /** Sans titre ni description propres, ceux des réglages du site. */
  title?: () => string | null | undefined
  description?: () => string | null | undefined
  image?: () => ImageField | null | undefined
  noindex?: () => boolean
}

/** Titre, description, image de partage et adresse canonique d'une page. */
export function usePageSeo(page: PageSeo = {}) {
  const { data: settings } = useSiteSettings()
  const { shareImage } = useSanityImage()
  const url = useSiteUrl(useRoute().path)

  const title = computed(() => {
    const own = stegaClean(page.title?.())
    return own ? `${own} · ${siteName}` : stegaClean(settings.value?.defaultSeo?.title) || siteName
  })
  const description = computed(() => stegaClean(page.description?.() || settings.value?.defaultSeo?.description) || undefined)
  const image = computed(() => shareImage(page.image?.() ?? settings.value?.defaultSeo?.ogImage))

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: 'website',
    ogSiteName: siteName,
    ogLocale: 'fr_FR',
    ogUrl: url,
    ogImage: image,
    twitterCard: () => (image.value ? 'summary_large_image' : 'summary'),
    robots: () => (page.noindex?.() ? 'noindex, nofollow' : undefined),
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
