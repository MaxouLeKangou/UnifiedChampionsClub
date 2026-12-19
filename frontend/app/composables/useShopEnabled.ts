/**
 * La boutique est construite mais fermée : sans le drapeau, ni section, ni
 * lien, ni page (NUXT_PUBLIC_SHOP_ENABLED).
 */
export function useShopEnabled() {
  return Boolean(useRuntimeConfig().public.shopEnabled)
}
