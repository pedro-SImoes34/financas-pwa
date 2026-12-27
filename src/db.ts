import Dexie, { type EntityTable } from 'dexie'
import type { Category, Transaction } from './types'

export const db = new Dexie('financas') as Dexie & {
  transactions: EntityTable<Transaction, 'id'>
  categories: EntityTable<Category, 'id'>
}

db.version(1).stores({
  transactions: 'id, date, type, createdAt',
})

db.version(2).stores({
  transactions: 'id, date, type, categoryId, createdAt',
  categories: 'id, type',
})