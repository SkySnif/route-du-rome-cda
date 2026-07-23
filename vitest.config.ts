import { mergeConfig, defineConfig } from 'vitest/config'
import viteConfig from './vite.config'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'node',
      globals: true,
      include: ['src/**/*.test.ts', 'src/**/__tests__/**/*.test.ts'],
      coverage: {
        provider: 'v8',
        reporter: ['text', 'html', 'lcov'],
        include: ['src/**/*.ts'],
        exclude: [
          'node_modules/',
          'dist/',
          'tests/',
          '**/*.config.*',
          'src/**/__tests__/**',
          '**/main.ts',
          'src/**/*.test.ts',
          'src/**/Mock*.ts',
          'src/**/I*.ts',
          'src/database/migrations/**',
          'src/server.ts',
          'src/app.ts',
        ],
      },
    },
  }),
)
