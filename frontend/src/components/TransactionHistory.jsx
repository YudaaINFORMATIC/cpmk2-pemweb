import React, { useState } from 'react'

export default function TransactionHistory({ transactions }) {
  const [sortBy, setSortBy] = useState('recent')
  const [filterType, setFilterType] = useState('all')

  const getSortedTransactions = () => {
    let sorted = [...transactions]
    
    if (sortBy === 'recent') {
      sorted.sort((a, b) => b.timestamp - a.timestamp)
    } else if (sortBy === 'oldest') {
      sorted.sort((a, b) => a.timestamp - b.timestamp)
    } else if (sortBy === 'amount-high') {
      sorted.sort((a, b) => parseFloat(b.amount) - parseFloat(a.amount))
    } else if (sortBy === 'amount-low') {
      sorted.sort((a, b) => parseFloat(a.amount) - parseFloat(b.amount))
    }

    return sorted
  }

  if (!transactions || transactions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-4xl mb-4">📭</p>
        <p className="text-brand-600 text-lg">No transactions yet. Be the first to donate!</p>
      </div>
    )
  }

  const displayedTransactions = getSortedTransactions()

  return (
    <div className="space-y-4">
      {/* Filters and Sorting */}
      <div className="card p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              📊 Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="recent">Most Recent</option>
              <option value="oldest">Oldest First</option>
              <option value="amount-high">Highest Amount</option>
              <option value="amount-low">Lowest Amount</option>
            </select>
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-3">
        {displayedTransactions.map((t, idx) => (
          <div 
            key={t.id || idx}
            className="card p-4 border border-slate-100 hover:shadow-lg transition duration-200">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-sm font-semibold text-brand-700">💰 {t.amount} ETH</p>
                <p className="text-xs muted">{new Date((t.timestamp || 0) * 1000).toLocaleString()}</p>
              </div>
              <div className="text-right text-xs muted">#{displayedTransactions.length - idx}</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
              {/* Number & Date */}
              <div className="md:col-span-1">
                <p className="text-xs uppercase tracking-wide text-gray-500 font-semibold">#{displayedTransactions.length - idx}</p>
                <p className="text-sm text-gray-700 font-medium">
                  {new Date((t.timestamp || 0) * 1000).toLocaleDateString()}
                </p>
              </div>

              {/* Amount */}
              <div className="md:col-span-1">
                <p className="text-xs uppercase tracking-wide text-gray-500 font-semibold">Amount</p>
                <p className="text-xl font-bold text-green-600">💰 {t.amount} ETH</p>
              </div>

              {/* From Address */}
              <div className="md:col-span-2">
                <p className="text-xs uppercase tracking-wide text-gray-500 font-semibold">From</p>
                <p className="text-xs font-mono text-gray-700 break-all">{t.from}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* To Address */}
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500 font-semibold">To</p>
                <p className="text-xs font-mono text-gray-700 break-all">{t.to}</p>
              </div>

              {/* Time */}
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500 font-semibold">Time</p>
                <p className="text-sm text-gray-700">
                  {new Date((t.timestamp || 0) * 1000).toLocaleTimeString()}
                </p>
              </div>
            </div>

            {/* Message */}
            {t.message && (
              <div className="mt-3 pt-3 border-t border-gray-300">
                <p className="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-1">💬 Message</p>
                <p className="text-sm text-gray-800 italic bg-white p-2 rounded">\"{t.message}\"</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
