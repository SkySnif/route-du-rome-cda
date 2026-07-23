import type { IBaseEntity } from '#/shared/Domain/interfaces/IBaseEntity.js'
import type { IBaseEntityData } from '#/shared/Domain/interfaces/IBaseEntityData.js'

/**
 * Classe de base abstraite pour toutes les entités du domaine.
 * Mutualise les champs id/createdAt/updatedAt et leurs getters.
 */
export abstract class BaseEntity<
  T extends IBaseEntityData = IBaseEntityData,
> implements IBaseEntity<T> {
  protected readonly id: string
  protected readonly createdAt?: Date
  protected readonly updatedAt?: Date

  protected constructor(data: T) {
    this.id = data.id
  }

  public getId(): string {
    return this.id
  }

  public abstract toData(): T
}
