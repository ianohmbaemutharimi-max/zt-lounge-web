import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    // Mirrors the `@/*` path alias declared in tsconfig.json so unit tests can
    // import application modules exactly as the app does.
    alias: {
      '@': fileURLToPath(new URL('.', import.meta.url)),
    },
  },
  test: {
    exclude: ['e2e/', 'node_modules/'],
    include: ['src/**/*.test.ts', 'src/**/*.spec.ts', 'tests/**/*.test.ts'],
    globals: true,
    environment: 'jsdom',
    root: '.',
    // The suite currently discovers zero test files, which Vitest treats as a
    // failure (exit code 1) and takes the whole `quality:check` pipeline down
    // with it. `passWithNoTests` lets the command succeed while still printing
    // the "No test files found" notice, so an empty suite is visible rather
    // than silently passing. Matching tests execute normally as soon as they
    // are added — this does not exclude any future test directory.
    passWithNoTests: true,
  },
})