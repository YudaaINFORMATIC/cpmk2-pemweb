import React, { useEffect, useState } from 'react'
import { ethers } from 'ethers'
import Transactions from './components/Transactions'
import Donation from './components/Donation'
import TransactionHistory from './components/TransactionHistory'

const BACKEND_URL = 'http://localhost:3001/api/transactions'
const STATS_URL = 'http://localhost:3001/api/statistics'

// Sample Sepolia contract address (replace with actual if available)
const CONTRACT_ADDRESS = '0x0000000000000000000000000000000000000000'
const CONTRACT_ABI = [
  'function getTransactions() view returns (tuple(address from, address to, uint256 amount, uint256 timestamp, string message)[])'
]

export default function App() {
  const [account, setAccount] = useState(null)
  const [balance, setBalance] = useState(null)
  const [txs, setTxs] = useState([])
  const [statistics, setStatistics] = useState(null)
  const [activeTab, setActiveTab] = useState('donate')

  useEffect(() => {
    fetchBackendTxs()
    fetchStatistics()
    // Refresh data every 5 seconds
    const interval = setInterval(() => {
      fetchBackendTxs()
      fetchStatistics()
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  async function connectWallet() {
    if (!window.ethereum) return alert('MetaMask not found')
    try {
      // Request accounts via the provider API (works reliably across wallets)
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      const addr = accounts && accounts[0]
      if (!addr) throw new Error('No account returned')

      const provider = new ethers.BrowserProvider(window.ethereum)
      setAccount(addr)

      // get balance
      try {
        const bal = await provider.getBalance(addr)
        setBalance(ethers.formatEther(bal))
      } catch (e) {
        console.warn('Could not read balance', e)
      }

      // Try to read contract transactions (best-effort)
      try {
        const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider)
        const cTxs = await contract.getTransactions()
        const mapped = (cTxs || []).map((t, i) => ({
          id: `c-${i}`,
          from: t.from,
          to: t.to,
          amount: t.amount ? ethers.formatEther(t.amount) : String(t.amount || '0'),
          timestamp: Number(t.timestamp || 0n),
          message: t.message || ''
        }))
        if (mapped.length) setTxs(mapped)
      } catch (e) {
        // ignore contract errors, fallback to backend
      }
    } catch (e) {
      console.error(e)
      alert('Failed to connect wallet: ' + (e && e.message ? e.message : e))
    }
  }

  // Listen for account / chain changes from the wallet and keep UI in sync
  useEffect(() => {
    if (!window.ethereum || !window.ethereum.on) return
    const handleAccounts = (accounts) => setAccount(accounts && accounts[0] ? accounts[0] : null)
    const handleChain = () => window.location.reload()
    window.ethereum.on('accountsChanged', handleAccounts)
    window.ethereum.on('chainChanged', handleChain)
    return () => {
      try {
        window.ethereum.removeListener('accountsChanged', handleAccounts)
        window.ethereum.removeListener('chainChanged', handleChain)
      } catch (e) {}
    }
  }, [])

  async function fetchBackendTxs() {
    try {
      const res = await fetch(BACKEND_URL)
      const data = await res.json()
      setTxs(data)
    } catch (e) {
      console.error('Failed to fetch backend txs', e)
    }
  }

  async function fetchStatistics() {
    try {
      const res = await fetch(STATS_URL)
      const data = await res.json()
      setStatistics(data)
    } catch (e) {
      console.error('Failed to fetch statistics', e)
    }
  }

  const handleDonationSuccess = (newTransaction) => {
    setTxs([newTransaction, ...txs])
    fetchStatistics()
  }

return (
  <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 relative overflow-x-hidden">
    
    {/* --- Background Ambience (Deep Space Vibe) --- */}
    <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
      <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-purple-900/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-cyan-900/20 rounded-full blur-[120px]" />
      <div className="absolute top-[20%] right-[30%] w-[20rem] h-[20rem] bg-blue-600/10 rounded-full blur-[100px]" />
    </div>

    {/* --- Navbar (Sticky & Glass) --- */}
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-slate-950/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo Area */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 text-white font-bold text-lg">
            Ξ
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-white tracking-tight">EtherFund</h1>
            <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">Web3 Donation Protocol</p>
          </div>
        </div>

        {/* Wallet Connection */}
        <button 
          onClick={connectWallet} 
          className={`group relative px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 border overflow-hidden ${
            account 
              ? 'bg-slate-900 border-cyan-500/30 text-cyan-400 hover:border-cyan-400/50' 
              : 'bg-white text-slate-950 hover:bg-cyan-50 border-transparent hover:shadow-[0_0_15px_rgba(34,211,238,0.5)]'
          }`}
        >
          {account ? (
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end leading-none">
                <span className="text-xs text-slate-400 mb-0.5">Connected</span>
                <span className="font-mono font-bold tracking-wide">{account.slice(0,6)}...{account.slice(-4)}</span>
              </div>
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-slate-950 text-xs shadow-inner">
                🦊
              </div>
            </div>
          ) : (
            <span className="flex items-center gap-2">Connect Wallet <span>→</span></span>
          )}
        </button>
      </div>
    </header>

    {/* --- Main Dashboard Content --- */}
    <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      
      {/* Grid Layout: Stacks on Mobile, 12-Col on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* === LEFT PANEL (Sidebar/Stats) - Span 4 Cols === */}
        <aside className="lg:col-span-4 xl:col-span-3 flex flex-col gap-6 sticky top-24">
          
          {/* Card 1: User Balance / Status */}
          <div className="rounded-2xl p-6 bg-gradient-to-b from-slate-800/80 to-slate-900/80 border border-white/10 backdrop-blur-md shadow-2xl relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"/>
            
            <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span> Your Wallet
            </h3>
            
            <div className="mb-6">
              <p className="text-sm text-slate-500 mb-1">Available Balance</p>
              <div className="text-3xl font-mono font-bold text-white tracking-tight">
                {balance ? parseFloat(balance).toFixed(4) : '0.00'} 
                <span className="text-lg text-slate-500 ml-1">ETH</span>
              </div>
            </div>

            <div className="p-3 bg-slate-950/50 rounded-xl border border-white/5 text-xs text-slate-400 font-mono break-all">
              {account || 'Please connect wallet'}
            </div>
          </div>

          {/* Card 2: Platform Stats */}
          <div className="rounded-2xl p-6 bg-slate-900/60 border border-white/5 backdrop-blur-sm">
            <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-4">Global Activity</h3>
            
            {statistics ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-white/5">
                  <span className="text-slate-400 text-sm">Total Donations</span>
                  <span className="font-mono text-cyan-400 font-bold">{statistics.totalDonations}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-white/5">
                  <span className="text-slate-400 text-sm">Volume (ETH)</span>
                  <span className="font-mono text-purple-400 font-bold">{statistics.totalAmount}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Avg. Donation</span>
                  <span className="font-mono text-white">{statistics.averageDonation}</span>
                </div>
              </div>
            ) : (
              <div className="animate-pulse flex space-y-4 flex-col">
                <div className="h-4 bg-slate-800 rounded w-3/4"></div>
                <div className="h-4 bg-slate-800 rounded w-1/2"></div>
              </div>
            )}
          </div>
        </aside>


        {/* === RIGHT PANEL (Main Content) - Span 8 Cols === */}
        <section className="lg:col-span-8 xl:col-span-9 flex flex-col gap-6">
          
          {/* Custom Tabs Navigation */}
          <nav className="flex space-x-1 p-1 bg-slate-900/80 backdrop-blur rounded-xl border border-white/10 w-fit self-start sm:self-auto overflow-x-auto">
            <button
              onClick={() => setActiveTab('donate')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                activeTab === 'donate'
                  ? 'bg-slate-800 text-white shadow-lg shadow-black/20 ring-1 ring-white/10'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              ⚡ Make a Donation
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                activeTab === 'history'
                  ? 'bg-slate-800 text-white shadow-lg shadow-black/20 ring-1 ring-white/10'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              📜 Transaction History
            </button>
          </nav>

          {/* Dynamic Content Area */}
          <div className="relative min-h-[400px]">
            {activeTab === 'donate' && (
              <div className="bg-gradient-to-br from-slate-900 to-slate-900/80 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl animate-fade-in-up">
                 <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-white">Donate to the Cause</h2>
                    <div className="text-xs font-mono text-green-400 bg-green-900/20 px-2 py-1 rounded border border-green-900/50">
                      ● Contract Active
                    </div>
                 </div>
                 {/* Placeholder for Donation Component */}
                 <div className="bg-slate-950/30 rounded-xl border border-dashed border-slate-700/50 p-1">
                   <Donation 
                     account={account}
                     onDonationSuccess={handleDonationSuccess}
                     statistics={statistics}
                   />
                 </div>
              </div>
            )}

            {activeTab === 'history' && (
              <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-1 backdrop-blur-xl overflow-hidden animate-fade-in-up">
                <div className="p-6 border-b border-white/5 flex justify-between items-center">
                  <h2 className="text-xl font-bold text-white">Recent Transactions</h2>
                  <button className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">View on Etherscan ↗</button>
                </div>
                <div className="p-4 overflow-x-auto">
                   {/* Table Wrapper for better mobile scroll */}
                   <TransactionHistory transactions={txs} />
                </div>
              </div>
            )}
          </div>

        </section>
      </div>
    </main>

    {/* --- Footer --- */}
    <footer className="mt-12 py-8 border-t border-white/5 text-center relative z-10">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-slate-500 text-sm">
          Built with <span className="text-red-500">❤️</span> on Blockchain • 
          <a href="#" className="ml-2 text-cyan-500 hover:text-cyan-400 hover:underline decoration-cyan-500/30 transition-all">Smart Contract v1.0</a>
        </p>
      </div>
    </footer>
  </div>
)
}
