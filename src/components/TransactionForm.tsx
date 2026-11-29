import { useState } from 'react'
import { addTransaction } from '../transactions'
import { parseToCents, todayISO } from '../money'
import type { TransactionType } from '../types'

export function TransactionForm() {
  const [type, setType] = useState<TransactionType>('expense')
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState(todayISO())
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    const amountCents = parseToCents(amount)
    if (amountCents === null || amountCents <= 0) {
      setError('Informe um valor válido, como 12,50')
      return
    }
    if (!description.trim()) {
      setError('Informe uma descrição')
      return
    }

    await addTransaction({
      type,
      amountCents,
      description: description.trim(),
      date,
    })

    setAmount('')
    setDescription('')
    setError('')
  }

  const tabBase = 'flex-1 rounded-md py-2 font-medium'

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl bg-slate-800 p-4">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setType('expense')}
          className={`${tabBase} ${type === 'expense' ? 'bg-red-600' : 'bg-slate-700'}`}
        >
          Despesa
        </button>
        <button
          type="button"
          onClick={() => setType('income')}
          className={`${tabBase} ${type === 'income' ? 'bg-green-600' : 'bg-slate-700'}`}
        >
          Receita
        </button>
      </div>

      <input
        inputMode="decimal"
        placeholder="Valor (ex.: 12,50)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full rounded-md bg-slate-700 p-3 text-lg"
      />
      <input
        placeholder="Descrição"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full rounded-md bg-slate-700 p-3"
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full rounded-md bg-slate-700 p-3"
      />

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button type="submit" className="w-full rounded-md bg-blue-600 py-3 font-semibold">
        Salvar
      </button>
    </form>
  )
}