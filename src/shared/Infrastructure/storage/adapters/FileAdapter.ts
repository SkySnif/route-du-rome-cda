import fs from 'fs/promises'
import path from 'path'

import { IStorageAdapter } from '#/shared/Infrastructure/storage/interfaces/adapters/IStorageAdapter'
import { StorageOperation } from '#/shared/Infrastructure/storage/operations/StorageOperation'

export abstract class FileAdapter implements IStorageAdapter {
  protected basePath: string
  // protected encoding: string = 'utf8';
  protected encoding: BufferEncoding = 'utf8'

  constructor(basePath: string) {
    this.basePath = basePath
  }

  abstract connect(): Promise<void>
  abstract disconnect(): Promise<void>
  abstract query<T>(operation: StorageOperation, params: unknown[]): Promise<T>
  abstract transaction<T>(callback: () => Promise<T>): Promise<T>

  protected getFilePath(collection: string): string {
    return path.join(this.basePath, `${collection}.json`)
  }

  protected async readFile(collection: string): Promise<string> {
    try {
      const filePath = this.getFilePath(collection)
      //             const data: string = await fs.readFile(filePath, encoding || 'utf8' ) as any

      return await fs.readFile(filePath, this.encoding)
    } catch {
      return '[]'
    }
  }

  protected async writeFile(collection: string, data: string): Promise<void> {
    const filePath = this.getFilePath(collection)
    await fs.mkdir(path.dirname(filePath), { recursive: true })
    await fs.writeFile(filePath, data, this.encoding)
  }

  protected async ensureDirectory(): Promise<void> {
    await fs.mkdir(this.basePath, { recursive: true })
  }
}
