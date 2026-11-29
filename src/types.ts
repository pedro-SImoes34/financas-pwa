export type TransactionType = 'income' | 'expense'

export type Transaction = {
  id: string // UUID gerado no cliente
  type: TransactionType
  amountCents: number // sempre positivo, em centavos
  description: string
  date: string // 'YYYY-MM-DD'
  createdAt: number // timestamp em ms
}

export type NewTransaction = Omit<Transaction, 'id' | 'createdAt'>