import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const testAnchor = fileURLToPath(new URL('tests/anchor.ts', import.meta.url))

export default defineConfig(({ mode }) => ({
  resolve: { alias: mode === 'feature' ? [{ find: /^\.\/anchor$/, replacement: testAnchor }] : [] },
  test: {
    include: ['tests/unit/**/*.test.ts'],
    passWithNoTests: true,
    setupFiles: ['tests/unit/setup.ts'],
  },
}))
