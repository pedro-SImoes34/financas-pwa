import { TransactionForm } from './components/TransactionForm'
import { TransactionList } from './components/TransactionList'

function App() {
  return (
    <main className="mx-auto min-h-screen max-w-md space-y-6 p-4">
      <h1 className="text-2xl font-bold">Finanças</h1>
      <TransactionForm />
      <TransactionList />
    </main>
  )
}

export default App