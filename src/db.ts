import Dexie, { type EntityTable } from 'dexie'
import type { Transaction } from './types'

export const db = new Dexie('financas') as Dexie & {
  transactions: EntityTable<Transaction, 'id'>
}

db.version(1).stores({
  transactions: 'id, date, type, createdAt',
})