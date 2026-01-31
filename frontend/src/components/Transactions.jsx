import React from 'react'

export default function Transactions({ transactions }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-brand-600 text-lg">📭 No transactions yet.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {transactions.map((t) => (
        <div 
          key={t.id} 
          className="card p-5 border border-slate-100 hover:shadow-lg transition duration-200"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-gray-500 font-semibold">From</p>
              <p className="font-mono text-sm text-gray-900 break-all mt-1">{t.from}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-gray-500 font-semibold">To</p>
              <p className="font-mono text-sm text-gray-900 break-all mt-1">{t.to}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-gray-500 font-semibold">Amount</p>
              <p className="text-lg font-bold text-jade-600 mt-1">💰 {t.amount} ETH</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-gray-500 font-semibold">Timestamp</p>
              <p className="text-sm text-gray-700 mt-1">
                {new Date((t.timestamp || 0) * 1000).toLocaleString()}
              </p>
            </div>
          </div>
          {t.message && (
            <div className="mt-4 pt-4 border-t border-gray-300">
              <p className="text-xs uppercase tracking-wide text-gray-500 font-semibold">Message</p>
              <p className="text-sm text-gray-800 mt-1 italic">{t.message}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
