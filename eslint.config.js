import js from '@eslint/js'
import perfectionist from 'eslint-plugin-perfectionist'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig(
  { ignores: ['dist', 'dist-feature', 'playwright-report', 'test-results'] },
  js.configs.recommended,
  tseslint.configs.strict,
  perfectionist.configs['recommended-alphabetical'],
)
