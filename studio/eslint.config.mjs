import studio from '@sanity/eslint-config-studio'

export default [
  { ignores: ['dist/**', '.sanity/**', 'sanity.types.ts'] },
  ...studio,
]
