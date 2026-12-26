import { useState } from 'react'

function CardlessWithdrawal() {
  const INITIAL_BALANCE = 15000
  const amounts = [100, 500, 1000, 2000, 5000, 10000]

  // State
  const [balance, setBalance] = useState(INITIAL_BALANCE)
  const [amount, setAmount] = useState(0)
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')

  // Derived Value
  const totalWithdrawal = INITIAL_BALANCE - balance

  // Select Amount
  const handleSelectAmount = (value) => {
    setAmount(value)
    setMessage('')
    setStatus('')
  }

  // Withdraw Money
  const handleWithdraw = () => {
    if (amount <= 0) {
      return
    }

    if (amount > balance) {
      setMessage('Insufficient balance')
      setStatus('error')
      return
    }

    setBalance(prev => prev - amount)

    setMessage(
      `Withdrawal of ฿${amount.toLocaleString()} successful`
    )

    setStatus('success')
    setAmount(0)
  }

  // Cancel Selection
  const handleCancel = () => {
    setAmount(0)
    setMessage('')
    setStatus('')
  }

  // Reset Application
  const handleReset = () => {
    setBalance(INITIAL_BALANCE)
    setAmount(0)
    setMessage('')
    setStatus('')
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-emerald-800">
          Smart Bank
        </h1>

        <p className="text-slate-500">
          Cardless Withdrawal
        </p>
      </div>

      {/* Account Balance */}
      <div className="bg-emerald-900 text-white rounded-xl p-6 mb-6">

        <p className="text-emerald-200 text-sm">
          Available Balance
        </p>

        <p className="text-3xl font-bold my-2">
          ฿{balance.toLocaleString()}
        </p>

        <p className="text-emerald-200 text-sm">
          Savings Account •••• 1234
        </p>

      </div>

      {/* Amount Selection */}
      <h2 className="font-semibold mb-3">
        Select Withdrawal Amount
      </h2>

      <div className="grid grid-cols-2 gap-3">

        {amounts.map(value => (
          <button
            key={value}
            onClick={() => handleSelectAmount(value)}
            className={`border rounded-lg p-4 font-semibold
              ${
                amount === value
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
          >
            ฿{value.toLocaleString()}
          </button>
        ))}

      </div>

      {/* Selected Amount */}
      <div className="flex justify-between border-t mt-6 pt-4">

        <span>Selected Amount</span>

        <span className="text-xl font-bold">
          ฿{amount.toLocaleString()}
        </span>

      </div>

      {/* Transaction Message */}
      {message !== '' && (
        <p
          className={`text-center text-sm font-medium
            rounded-lg p-3 my-4
            ${
              status === 'success'
                ? 'bg-green-50 text-green-700'
                : 'bg-red-50 text-red-700'
            }`}
        >
          {message}
        </p>
      )}

      {/* Confirm Button */}
      <button
        onClick={handleWithdraw}
        disabled={amount === 0}
        className="w-full bg-emerald-700 text-white
                   rounded-lg py-3 font-semibold mt-4
                   hover:bg-emerald-800
                   disabled:opacity-40
                   disabled:cursor-not-allowed"
      >
        Confirm Withdrawal
      </button>

      {/* Cancel Button */}
      <button
        onClick={handleCancel}
        className="w-full border border-slate-300
                   text-slate-700 rounded-lg py-3
                   font-semibold mt-3 hover:bg-slate-100"
      >
        Cancel
      </button>

      {/* Total Withdrawal */}
      <div className="flex justify-between border-t mt-6 pt-4">

        <span className="text-slate-500">
          Total Withdrawal
        </span>

        <span className="font-bold">
          ฿{totalWithdrawal.toLocaleString()}
        </span>

      </div>

      {/* Reset Button */}
      <button
        onClick={handleReset}
        className="w-full text-sm text-slate-500
                   hover:text-slate-800 mt-4"
      >
        Reset Demo
      </button>

    </div>
  )
}

export default CardlessWithdrawal