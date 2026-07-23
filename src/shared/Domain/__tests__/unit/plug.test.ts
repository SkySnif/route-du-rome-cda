import { describe, expect, it } from 'vitest'

function plug() {
  const v_Test: boolean = Boolean(true)
  return v_Test
}

describe('plug function', () => {
  it('should return true', () => {
    const result = plug()
    expect(result).toEqual(true)
  })

  it('should return a boolean', () => {
    const result = plug()
    expect(typeof result).toBe('boolean')
  })
})
