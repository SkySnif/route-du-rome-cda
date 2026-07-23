// src/shared/Infrastructure/storage/operations/__tests__/StorageOperation.test.ts

import { test, expect, describe } from 'vitest'
import { StorageOperation } from '../StorageOperation'
import { OperationType } from '../../enum/OperationType'

// On garde describe uniquement pour organiser par méthode
describe('StorageOperation', () => {
  // ============ TESTS DU CONSTRUCTEUR ============
  test('constructor should set type and collection', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators')
    expect(op.type).toBe(OperationType.SELECT)
    expect(op.collection).toBe('explorators')
    expect(op.filter).toBeNull()
    expect(op.data).toBeNull()
  })

  test('constructor should work with all operation types', () => {
    const types = [
      OperationType.SELECT,
      OperationType.INSERT,
      OperationType.UPDATE,
      OperationType.DELETE,
      OperationType.EXISTS,
    ]

    types.forEach((type) => {
      const op = new StorageOperation(type, 'test')
      expect(op.type).toBe(type)
    })
  })

  // ============ TESTS DE withFilter ============
  test('withFilter() should add simple filter', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators')
    op.withFilter({ hero: 'elio' })
    expect(op.filter).toEqual({ hero: 'elio' })
    expect(op.hasFilter()).toBe(true)
  })

  test('withFilter() should add operator filter', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators')
    op.withFilter({ xp: { $gt: 100 } })
    expect(op.filter).toEqual({ xp: { $gt: 100 } })
  })

  test('withFilter() should support chaining', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators')
      .withFilter({ hero: 'elio' })
      .withLimit(10)

    expect(op.filter).toEqual({ hero: 'elio' })
    expect(op.limit).toBe(10)
  })

  // ============ TESTS DE withData ============
  test('withData() should add data', () => {
    const op = new StorageOperation(OperationType.INSERT, 'badges')
    op.withData({ name: 'Maritime', icon: '⚓' })
    expect(op.data).toEqual({ name: 'Maritime', icon: '⚓' })
    expect(op.hasData()).toBe(true)
  })

  test('withData() should support chaining', () => {
    const op = new StorageOperation(OperationType.UPDATE, 'explorators')
      .withFilter({ id: '1' })
      .withData({ xp: 450 })

    expect(op.filter).toEqual({ id: '1' })
    expect(op.data).toEqual({ xp: 450 })
  })

  // ============ TESTS DE withLimit ============
  test('withLimit() should add limit', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators')
    op.withLimit(10)
    expect(op.limit).toBe(10)
  })

  // ============ TESTS DE withOffset ============
  test('withOffset() should add offset', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators')
    op.withOffset(20)
    expect(op.offset).toBe(20)
  })

  // ============ TESTS DE withOrderBy ============
  test('withOrderBy() should default to ASC', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators')
    op.withOrderBy('xp')
    expect(op.orderBy).toEqual({ field: 'xp', direction: 'ASC' })
  })

  test('withOrderBy() should accept direction parameter', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators')
    op.withOrderBy('xp', 'DESC')
    expect(op.orderBy).toEqual({ field: 'xp', direction: 'DESC' })
  })

  // ============ TESTS DE withFields ============
  test('withFields() should specify fields', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators')
    op.withFields(['id', 'name', 'xp'])
    expect(op.fields).toEqual(['id', 'name', 'xp'])
  })

  // ============ TESTS DES BOOLEENS ============
  test('hasFilter() should return false when no filter', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators')
    expect(op.hasFilter()).toBe(false)
  })

  test('hasFilter() should return true when filter exists', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators')
    op.withFilter({ hero: 'elio' })
    expect(op.hasFilter()).toBe(true)
  })

  test('hasFilter() should return false when filter is empty', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators')
    op.withFilter({})
    expect(op.hasFilter()).toBe(false)
  })

  test('hasData() should return false when no data', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators')
    expect(op.hasData()).toBe(false)
  })

  test('hasData() should return true when data exists', () => {
    const op = new StorageOperation(OperationType.INSERT, 'badges')
    op.withData({ name: 'test' })
    expect(op.hasData()).toBe(true)
  })

  // ============ TESTS DE CLONE ============
  test('clone() should create deep copy', () => {
    const original = new StorageOperation(OperationType.SELECT, 'explorators')
      .withFilter({ hero: 'elio' })
      .withData({ xp: 450 })
      .withLimit(10)
      .withOffset(20)
      .withOrderBy('xp', 'DESC')
      .withFields(['id', 'name'])

    const cloned = original.clone()

    // Valeurs identiques
    expect(cloned.type).toBe(original.type)
    expect(cloned.collection).toBe(original.collection)
    expect(cloned.filter).toEqual(original.filter)
    expect(cloned.data).toEqual(original.data)
    expect(cloned.limit).toBe(original.limit)
    expect(cloned.orderBy).toEqual(original.orderBy)
    expect(cloned.fields).toEqual(original.fields)

    // Objets différents (deep copy)
    expect(cloned.filter).not.toBe(original.filter)
    expect(cloned.data).not.toBe(original.data)
    expect(cloned.fields).not.toBe(original.fields)
  })

  test('clone() should handle operation without optional properties', () => {
    const original = new StorageOperation(OperationType.DELETE, 'quests')
    const cloned = original.clone()

    expect(cloned.type).toBe(OperationType.DELETE)
    expect(cloned.collection).toBe('quests')
    expect(cloned.filter).toBeNull()
    expect(cloned.data).toBeNull()
    expect(cloned.limit).toBeNull()
    expect(cloned.offset).toBeNull()
    expect(cloned.orderBy).toBeNull()
    expect(cloned.fields).toBeNull()
  })

  // ============ TESTS DE SERIALISATION ============
  test('toJSON() should serialize operation', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators')
      .withFilter({ hero: 'elio' })
      .withData({ xp: 450 })
      .withLimit(10)
      .withOrderBy('xp', 'DESC')
      .withFields(['id', 'name'])

    const json = op.toJSON()

    expect(json).toEqual({
      type: OperationType.SELECT,
      collection: 'explorators',
      filter: { hero: 'elio' },
      data: { xp: 450 },
      limit: 10,
      offset: null,
      orderBy: { field: 'xp', direction: 'DESC' },
      fields: ['id', 'name'],
    })
  })

  test('toString() should return JSON string', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators').withFilter({
      hero: 'elio',
    })

    const str = op.toString()
    expect(typeof str).toBe('string')
    expect(() => JSON.parse(str)).not.toThrow()

    const parsed = JSON.parse(str)
    expect(parsed.type).toBe(OperationType.SELECT)
    expect(parsed.collection).toBe('explorators')
    expect(parsed.filter).toEqual({ hero: 'elio' })
  })

  // ============ TESTS D'INTEGRATION (scénarios) ============
  test('should create SELECT operation', () => {
    const op = new StorageOperation(OperationType.SELECT, 'explorators')
      .withFilter({ hero: 'elio' })
      .withFields(['id', 'name', 'xp'])
      .withOrderBy('xp', 'DESC')
      .withLimit(10)

    expect(op.type).toBe(OperationType.SELECT)
    expect(op.collection).toBe('explorators')
    expect(op.filter).toEqual({ hero: 'elio' })
    expect(op.fields).toEqual(['id', 'name', 'xp'])
    expect(op.orderBy).toEqual({ field: 'xp', direction: 'DESC' })
    expect(op.limit).toBe(10)
  })

  test('should create INSERT operation', () => {
    const op = new StorageOperation(OperationType.INSERT, 'badges').withData({
      id: 'badge_1',
      name: 'Maritime',
      icon: '⚓',
    })

    expect(op.type).toBe(OperationType.INSERT)
    expect(op.collection).toBe('badges')
    expect(op.data).toEqual({ id: 'badge_1', name: 'Maritime', icon: '⚓' })
    expect(op.hasData()).toBe(true)
  })

  test('should create UPDATE operation', () => {
    const op = new StorageOperation(OperationType.UPDATE, 'explorators')
      .withFilter({ id: '1' })
      .withData({ xp: 450 })

    expect(op.type).toBe(OperationType.UPDATE)
    expect(op.hasFilter()).toBe(true)
    expect(op.hasData()).toBe(true)
    expect(op.filter).toEqual({ id: '1' })
    expect(op.data).toEqual({ xp: 450 })
  })

  test('should create DELETE operation', () => {
    const op = new StorageOperation(OperationType.DELETE, 'quests').withFilter({ id: 'maritime' })

    expect(op.type).toBe(OperationType.DELETE)
    expect(op.hasFilter()).toBe(true)
    expect(op.filter).toEqual({ id: 'maritime' })
  })

  test('should create EXISTS operation', () => {
    const op = new StorageOperation(OperationType.EXISTS, 'professionals').withFilter({
      id: 'morgane',
    })

    expect(op.type).toBe(OperationType.EXISTS)
    expect(op.hasFilter()).toBe(true)
    expect(op.filter).toEqual({ id: 'morgane' })
  })
})
