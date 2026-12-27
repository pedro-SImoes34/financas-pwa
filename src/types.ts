export type TransactionType = 'income' | 'expense'

export type Category = {
  id: string
  name: string
  type: TransactionType // categorias de despesa e de receita são separadas
}

export type Transaction = {
  id: string // UUID gerado no cliente
  type: TransactionType
  amountCents: number // sempre positivo, em centavos
  description: string
  date: string // 'YYYY-MM-DD'
  categoryId?: string
  createdAt: number // timestamp em ms
}

export type NewTransaction = Omit<Transaction, 'id' | 'createdAt'>