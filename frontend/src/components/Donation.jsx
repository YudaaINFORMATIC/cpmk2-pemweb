import React, { useState } from 'react'

export default function Donation({ account, onDonationSuccess, statistics }) {
  const [loading, setLoading] = useState(false)
  const [amount, setAmount] = useState('')
  const [message, setMessage] = useState('')
  const [recipientAddress, setRecipientAddress] = useState('0x0000000000000000000000000000000000000000')
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState(null)

  const handleDonate = async (e) => {
    e.preventDefault()
    setError(null)

    // Validation
    if (!recipientAddress || recipientAddress.trim() === '') {
      setError('Please enter recipient address')
      return
    }

    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount greater than 0')
      return
    }

    const parsedAmount = parseFloat(amount)
    if (isNaN(parsedAmount)) {
      setError('Invalid amount format')
      return
    }

    setLoading(true)
    try {
      console.log('Sending donation:', { 
        from: account || '0x0000000000000000000000000000000000000000',
        to: recipientAddress,
        amount: parsedAmount,
        message: message
      })

      const response = await fetch('http://localhost:3001/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: account || '0x0000000000000000000000000000000000000000',
          to: recipientAddress,
          amount: parsedAmount,
          message: message
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || `HTTP Error: ${response.status}`)
      }

      console.log('Donation successful:', data)
      setSuccess(true)
      setAmount('')
      setMessage('')
      
      setTimeout(() => setSuccess(false), 3000)
      if (onDonationSuccess) {
        onDonationSuccess(data)
      }
    } catch (error) {
      console.error('Error donating:', error)
      setError(error.message || 'Failed to process donation. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card p-6 mb-8">
      <h2 className="text-2xl font-semibold text-brand-700 mb-4">💝 Donate Now</h2>
      
      {/* Statistics */}
      {statistics && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-br from-sunset-50 to-sunset-100 p-4 rounded-lg border border-sunset-200">
            <p className="text-sm text-gray-600">Total Donations</p>
            <p className="text-2xl font-bold text-blue-600">{statistics.totalDonations}</p>
          </div>
          <div className="bg-gradient-to-br from-jade-50 to-jade-100 p-4 rounded-lg border border-jade-200">
            <p className="text-sm text-gray-600">Total Amount</p>
            <p className="text-2xl font-bold text-green-600">{statistics.totalAmount} ETH</p>
          </div>
          <div className="bg-gradient-to-br from-lavender-50 to-lavender-100 p-4 rounded-lg border border-lavender-200">
            <p className="text-sm text-gray-600">Average Donation</p>
            <p className="text-2xl font-bold text-purple-600">{statistics.averageDonation} ETH</p>
          </div>
        </div>
      )}

      <form onSubmit={handleDonate} className="space-y-4">
        {/* Recipient Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            🏪 Recipient Address
          </label>
          <input
            type="text"
            value={recipientAddress}
            onChange={(e) => setRecipientAddress(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
            placeholder="0x..."
            required
            disabled={loading}
          />
        </div>

        {/* Donation Amount */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              💰 Amount (ETH)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              step="0.0001"
              min="0.0001"
              placeholder="0.01"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={loading}
              required
            />
          </div>

          {/* Quick Amount Buttons */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ⚡ Quick Select
            </label>
            <div className="flex gap-2">
              {['0.01', '0.05', '0.1'].map((quickAmount) => (
                <button
                  key={quickAmount}
                  type="button"
                  onClick={() => setAmount(quickAmount)}
                  className="flex-1 px-3 py-2 bg-white/60 hover:bg-white/80 text-gray-800 font-semibold rounded-lg transition"
                  disabled={loading}
                >
                  {quickAmount}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            💬 Message (Optional)
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Leave a message..."
            maxLength={100}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows="3"
            disabled={loading}
          />
          <p className="text-xs text-gray-500 mt-1">{message.length}/100</p>
        </div>

        {/* Donor Address Info */}
        {account && (
          <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
            <p className="text-xs text-gray-600">From:</p>
            <p className="text-sm font-mono text-gray-900 break-all">{account}</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg">
            ❌ {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded-lg animate-pulse">
            ✅ Donation successful! Thank you for your contribution.
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !amount || !recipientAddress}
          className="w-full bg-gradient-to-r from-brand-500 to-jade-600 hover:from-brand-600 hover:to-jade-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-3 px-4 rounded-lg transition duration-200 transform hover:scale-105 disabled:hover:scale-100"
        >
          {loading ? '⏳ Processing...' : '🎉 Donate Now'}
        </button>
      </form>
    </div>
  )
}
