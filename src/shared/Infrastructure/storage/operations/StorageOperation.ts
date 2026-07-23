// shared/Infrastructure/storage/operations/StorageOperation.ts

import { OperationType } from '#/shared/Infrastructure/storage/enum/OperationType'

/**
 * StorageOperation
 *
 * Représente une opération de stockage de manière générique.
 * Indépendant du type de storage (SQL, JSON, XML, etc.)
 *
 * Exemples d'utilisation :
 *
 * // SELECT
 * const op = new StorageOperation(OperationType.SELECT, 'explorators')
 *     .withFilter({ hero: 'elio' });
 *
 * // INSERT
 * const op = new StorageOperation(OperationType.INSERT, 'badges')
 *     .withData({ id: 'badge_maritime', name: 'Maritime', icon: '⚓' });
 *
 * // UPDATE
 * const op = new StorageOperation(OperationType.UPDATE, 'explorators')
 *     .withFilter({ id: 'explorator_1' })
 *     .withData({ xp: 450 });
 *
 * // DELETE
 * const op = new StorageOperation(OperationType.DELETE, 'quests')
 *     .withFilter({ id: 'maritime' });
 *
 * // EXISTS
 * const op = new StorageOperation(OperationType.EXISTS, 'professionals')
 *     .withFilter({ id: 'morgane' });
 */
export class StorageOperation {
  private _type: OperationType
  private _collection: string
  private _filter: Record<string, unknown> | null = null
  private _data: Record<string, unknown> | null = null
  private _limit: number | null = null
  private _offset: number | null = null
  private _orderBy: { field: string; direction: 'ASC' | 'DESC' } | null = null
  private _fields: string[] | null = null

  constructor(type: OperationType, collection: string) {
    this._type = type
    this._collection = collection
  }

  /**
   * Ajoute un filtre à l'opération
   * Exemple: withFilter({ hero: 'elio' }) => WHERE hero = 'elio'
   *          withFilter({ xp: { $gt: 100 } }) => WHERE xp > 100
   */
  withFilter(filter: Record<string, unknown>): this {
    this._filter = filter
    return this
  }

  /**
   * Ajoute des données à l'opération
   * Exemple: withData({ xp: 450, name: 'Élio' }) => SET xp = 450, name = 'Élio'
   */
  withData(data: Record<string, unknown>): this {
    this._data = data
    return this
  }

  /**
   * Ajoute une limite à l'opération
   * Exemple: withLimit(10) => LIMIT 10
   */
  withLimit(limit: number): this {
    this._limit = limit
    return this
  }

  /**
   * Ajoute un offset à l'opération
   * Exemple: withOffset(20) => OFFSET 20
   */
  withOffset(offset: number): this {
    this._offset = offset
    return this
  }

  /**
   * Ajoute un ordre à l'opération
   * Exemple: withOrderBy('xp', 'DESC') => ORDER BY xp DESC
   */
  withOrderBy(field: string, direction: 'ASC' | 'DESC' = 'ASC'): this {
    this._orderBy = { field, direction }
    return this
  }

  /**
   * Spécifie les champs à retourner
   * Exemple: withFields(['id', 'name', 'xp']) => SELECT id, name, xp
   */
  withFields(fields: string[]): this {
    this._fields = fields
    return this
  }

  // Getters
  get type(): OperationType {
    return this._type
  }

  get collection(): string {
    return this._collection
  }

  get filter(): Record<string, unknown> | null {
    return this._filter
  }

  get data(): Record<string, unknown> | null {
    return this._data
  }

  get limit(): number | null {
    return this._limit
  }

  get offset(): number | null {
    return this._offset
  }

  get orderBy(): { field: string; direction: 'ASC' | 'DESC' } | null {
    return this._orderBy
  }

  get fields(): string[] | null {
    return this._fields
  }

  /**
   * Vérifie si l'opération a un filtre
   */
  hasFilter(): boolean {
    return this._filter !== null && Object.keys(this._filter).length > 0
  }

  /**
   * Vérifie si l'opération a des données
   */
  hasData(): boolean {
    return this._data !== null && Object.keys(this._data).length > 0
  }

  /**
   * Clone l'opération
   */
  clone(): StorageOperation {
    const op = new StorageOperation(this._type, this._collection)
    if (this._filter) op.withFilter({ ...this._filter })
    if (this._data) op.withData({ ...this._data })
    if (this._limit) op.withLimit(this._limit)
    if (this._offset) op.withOffset(this._offset)
    if (this._orderBy) op.withOrderBy(this._orderBy.field, this._orderBy.direction)
    if (this._fields) op.withFields([...this._fields])
    return op
  }

  /**
   * Convertit l'opération en objet JSON (pour logging ou débogage)
   */
  toJSON(): Record<string, unknown> {
    return {
      type: this._type,
      collection: this._collection,
      filter: this._filter,
      data: this._data,
      limit: this._limit,
      offset: this._offset,
      orderBy: this._orderBy,
      fields: this._fields,
    }
  }

  /**
   * Convertit l'opération en chaîne lisible (pour logging)
   */
  toString(): string {
    return JSON.stringify(this.toJSON(), null, 2)
  }
}
