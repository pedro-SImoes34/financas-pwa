import { db } from './db'
import type { Category } from './types'

// IDs fixos de propósito: o mesmo ID em todos os aparelhos evita
// categorias duplicadas quando sincronizarmos com a nuvem (v0.4).
const DEFAULT_CATEGORIES: Category[] = [
  { id: 'expense-food', name: 'Alimentação', type: 'expense' },
  { id: 'expense-transport', name: 'Transporte', type: 'expense' },
  { id: 'expense-housing', name: 'Moradia', type: 'expense' },
  { id: 'expense-health', name: 'Saúde', type: 'expense' },
  { id: 'expense-leisure', name: 'Lazer', type: 'expense' },
  { id: 'expense-education', name: 'Educação', type: 'expense' },
  { id: 'expense-shopping', name: 'Compras', type: 'expense' },
  { id: 'expense-other', name: 'Outros', type: 'expense' },
  { id: 'income-salary', name: 'Salário', type: 'income' },
  { id: 'income-freelance', name: 'Freelance', type: 'income' },
  { id: 'income-investments', name: 'Investimentos', type: 'income' },
  { id: 'income-other', name: 'Outros', type: 'income' },
]

export async function seedCategories(): Promise<void> {
  await db.categories.bulkPut(DEFAULT_CATEGORIES)
}

export function listCategories(): Promise<Category[]> {
  return db.categories.toArray()
}