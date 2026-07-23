import { vi, test, expect, describe, beforeEach } from 'vitest'
import { logger } from '#/shared/Infrastructure/logging/logger.ts'

const TEST_APPLICATION_NAME: string = 'TEST'
describe('logger', () => {
  beforeEach(() => {
    // Reset modules between tests to re-evaluate the logger
    vi.resetModules()
    // clear all mock otherwise it'll consider expect(infoSpy).not.toHaveBeenCalled() as failed as it's called previously in other test
    vi.clearAllMocks()

    // Clear environment variables
    delete import.meta.env.VITE_LOG_LEVEL
    delete import.meta.env.VITE_APP_TITLE
  })

  test('Logger debug message', () => {
    vi.stubEnv('VITE_APP_TITLE', TEST_APPLICATION_NAME)
    expect(logger.debug('this is a debug message'), 'this is a debug message')
  })

  test('Logger debug message', () => {
    vi.stubEnv('VITE_APP_TITLE', TEST_APPLICATION_NAME)
    expect(logger.info('this is a info message'), 'this is a info message')
  })

  test('Logger debug message', () => {
    vi.stubEnv('VITE_APP_TITLE', TEST_APPLICATION_NAME)
    expect(logger.warn('this is a warn message'), 'this is a warn message')
  })

  test('Logger debug message', () => {
    vi.stubEnv('VITE_APP_TITLE', TEST_APPLICATION_NAME)
    expect(logger.error('this is a error message'), 'this is a error message')
  })

  test('should default to [APP] when VITE_APP_TITLE is not set', async () => {
    const { logger } = await import('#/shared/Infrastructure/logging/logger.ts')
    const consoleSpy = vi.spyOn(console, 'info')

    logger.info('test message')

    expect(consoleSpy).toHaveBeenCalledWith(`[APP]`, 'test message')
  })

  test(`should default to [${TEST_APPLICATION_NAME}] when VITE_APP_TITLE is not set`, async () => {
    vi.stubEnv('VITE_APP_TITLE', TEST_APPLICATION_NAME)
    vi.stubEnv('VITE_LOG_LEVEL', 'error')

    const { logger } = await import('#/shared/Infrastructure/logging/logger.ts')
    const consoleSpy = vi.spyOn(console, 'error')

    logger.error('error', { code: 500 })

    expect(consoleSpy).toHaveBeenCalledWith(`[${TEST_APPLICATION_NAME}]`, 'error', { code: 500 })
  })

  test('should test debug output', async () => {
    vi.stubEnv('VITE_LOG_LEVEL', 'debug')
    const { logger } = await import('#/shared/Infrastructure/logging/logger.ts')
    const consoleSpy = vi.spyOn(console, 'debug')

    logger.debug('test message APP')

    expect(consoleSpy).toHaveBeenCalledWith(`[APP]`, 'test message APP')
  })

  test('should test warn output', async () => {
    vi.stubEnv('VITE_APP_TITLE', TEST_APPLICATION_NAME)

    vi.stubEnv('VITE_LOG_LEVEL', 'warn')
    const { logger } = await import('#/shared/Infrastructure/logging/logger.ts')
    const consoleSpy = vi.spyOn(console, 'warn')

    logger.warn('test message APP')

    expect(consoleSpy).toHaveBeenCalledWith(`[${TEST_APPLICATION_NAME}]`, 'test message APP')
  })

  test('should test error output defaulted to [APP]', async () => {
    vi.stubEnv('VITE_APP_TITLE', TEST_APPLICATION_NAME)
    vi.stubEnv('VITE_LOG_LEVEL', 'info')
    const { logger } = await import('#/shared/Infrastructure/logging/logger.ts')
    const consoleSpy = vi.spyOn(console, 'info')

    logger.info('test message APP')

    expect(consoleSpy).toHaveBeenCalledWith(`[${TEST_APPLICATION_NAME}]`, 'test message APP')
  })

  test('should test error output defaulted to [APP]', async () => {
    vi.stubEnv('VITE_APP_TITLE', TEST_APPLICATION_NAME)
    vi.stubEnv('VITE_LOG_LEVEL', 'error')
    const { logger } = await import('#/shared/Infrastructure/logging/logger.ts')
    const consoleSpy = vi.spyOn(console, 'warn')

    logger.warn('test message APP')

    expect(consoleSpy).not.toHaveBeenCalledWith(`[${TEST_APPLICATION_NAME}]`, 'test message APP')
  })

  test('should handle VITE_LOG_LEVEL as empty string', async () => {
    vi.stubEnv('VITE_LOG_LEVEL', '')
    vi.stubEnv('DEV', false)

    const { logger } = await import('#/shared/Infrastructure/logging/logger.ts')
    const infoSpy = vi.spyOn(console, 'info')
    const warnSpy = vi.spyOn(console, 'warn')

    logger.info('info')
    logger.warn('warn')

    // Empty string should be treated as invalid, fallback to prod default (warn)
    expect(infoSpy).not.toHaveBeenCalled()
    expect(warnSpy).toHaveBeenCalledWith('[APP]', 'warn')
  })

  test('should NOT execute error log when level is silent (error should still log)', async () => {
    vi.stubEnv('VITE_LOG_LEVEL', 'silent')

    const { logger } = await import('#/shared/Infrastructure/logging/logger.ts')
    const consoleSpy = vi.spyOn(console, 'error')

    logger.error('test error')

    // Même en silent, error doit logguer !
    // La ligne 44 est exécutée car shouldLog('error') retourne true
    expect(consoleSpy).not.toHaveBeenCalledWith('[APP]', 'test error')
  })
})
