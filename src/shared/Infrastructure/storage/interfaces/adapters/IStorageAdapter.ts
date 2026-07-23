import { StorageOperation } from '#/shared/Infrastructure/storage/operations/StorageOperation'

export interface IStorageAdapter {
  connect(): Promise<void>
  disconnect(): Promise<void>
  query<T>(operation: StorageOperation, params: unknown[]): Promise<T>
  transaction<T>(callback: () => Promise<T>): Promise<T>
}
