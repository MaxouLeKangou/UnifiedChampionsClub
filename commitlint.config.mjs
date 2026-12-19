// Copier à la racine du projet. Nécessite :
//   pnpm add -D -w @commitlint/cli @commitlint/config-conventional
// Commitlint contrôle la forme (type, longueur, point final), pas la langue :
// le français est une convention de l'équipe.
// Le type et la portée sont en anglais ; seule la description est en français.
export default {
  extends: ['@commitlint/config-conventional'],
  // Les commits de Dependabot sont en anglais et parfois plus longs que 72 caractères.
  ignores: [(message) => message.includes('dependabot[bot]')],
  rules: {
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'chore', 'test', 'docs', 'refactor', 'perf', 'build', 'ci', 'style', 'revert'],
    ],
    'header-max-length': [2, 'always', 72],
    'subject-full-stop': [2, 'never', '.'],
    'scope-case': [2, 'always', 'kebab-case'],
    // Avertissement (niveau 1) si la portée n'est pas dans la liste usuelle.
    'scope-enum': [
      1,
      'always',
      [
        'core', 'ui', 'landing', 'hero', 'news', 'teams', 'game', 'shop', 'club',
        'menu', 'motion', 'sanity', 'studio', 'seo', 'a11y', 'legal', 'deps', 'ci', 'git', 'release',
      ],
    ],
    // Le corps contient du français et des URL : pas de limite de longueur de ligne.
    'body-max-line-length': [0],
  },
}
