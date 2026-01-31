# CPMK2 PEMWEB — Simple Ethereum Transactions Demo

This workspace contains a minimal backend (Express) and frontend (React + Vite) that demonstrates:

- `GET /api/transactions` returning dummy transaction JSON (backend)
- React frontend connecting to MetaMask via Ethers.js, showing connected wallet and balance, and displaying transactions from backend and a sample smart contract on Sepolia.

## Run (Windows)

1. Backend

```powershell
cd C:/xampp/htdocs/cpmk2-pemweb/backend
npm install
npm start
```

2. Frontend

```powershell
cd C:/xampp/htdocs/cpmk2-pemweb/frontend
npm install
npm run dev
```

Open the frontend dev URL (usually http://localhost:5173) and connect MetaMask (Sepolia network). If you have a deployed contract on Sepolia, update `CONTRACT_ADDRESS` and `CONTRACT_ABI` in `frontend/src/App.jsx`.
