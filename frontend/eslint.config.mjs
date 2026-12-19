// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  // Généré par « sanity typegen » : ne pas modifier à la main.
  ignores: ['app/types/sanity.types.ts'],
}, {
  rules: {
    // Les composants portent le nom de leur section (Hero, News, Club…).
    'vue/multi-word-component-names': 'off',
    'no-console': 'error',
    '@typescript-eslint/no-explicit-any': 'error',
  },
})
