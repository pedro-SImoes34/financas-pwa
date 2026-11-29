import { db } from './db'
import type { NewTransaction, Transaction } from './types'

export async function addTransaction(data: NewTransaction): Promise<Transaction> {
  if (!Number.isInteger(data.amountCents) || data.amountCents <= 0) {
    throw new Error('O valor deve ser um inteiro positivo em centavos')
  }

  const transaction: Transaction = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
  }

  await db.transactions.add(transaction)
  return transaction
}

export function listTransactions(): Promise<Transaction[]> {
  return db.transactions.orderBy('date').reverse().toArray()
}