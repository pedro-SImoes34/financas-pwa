import { useLiveQuery } from 'dexie-react-hooks'
import { listTransactions } from '../transactions'
import { formatCents, formatDate } from '../money'

export function TransactionList() {
  const transactions = useLiveQuery(() => listTransactions())

  if (transactions === undefined) return <p className="text-slate-400">Carregando...</p>
  if (transactions.length === 0) {
    return <p className="text-slate-400">Nenhum lançamento ainda.</p>
  }

  return (
    <ul className="divide-y divide-slate-700 rounded-xl bg-slate-800">
      {transactions.map((t) => (
        <li key={t.id} className="flex items-center justify-between p-4">
          <div>
            <p className="font-medium">{t.description}</p>
            <p className="text-sm text-slate-400">{formatDate(t.date)}</p>
          </div>
          <p className={t.type === 'income' ? 'text-green-400' : 'text-red-400'}>
            {t.type === 'income' ? '+' : '-'} {formatCents(t.amountCents)}
          </p>
        </li>
      ))}
    </ul>
  )
}