// shared/Infrastructure/storage/operations/OperationType.enum.ts

export enum OperationType {
  /** Add data*/
  SELECT = 'SELECT',
  /** Insert new data*/
  INSERT = 'INSERT',
  /** update data */
  UPDATE = 'UPDATE',
  /**delete data*/
  DELETE = 'DELETE',
  /** check if the data exists*/
  EXISTS = 'EXISTS',
}
