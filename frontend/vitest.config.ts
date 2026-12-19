import { defineConfig } from 'vitest/config'

// Logique pure seulement, sans navigateur ni réseau. Les parcours Playwright
// (tests/e2e) se lancent à part.
export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.ts'],
  },
})
