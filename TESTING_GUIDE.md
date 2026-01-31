# Blockchain Donation Platform - Testing Guide

## ✅ Fixed Issues

### Backend Fixes:
1. **Better Error Handling** - Menambahkan try-catch untuk semua endpoints
2. **Input Validation** - Validasi lebih ketat untuk `from`, `to`, dan `amount`
3. **Safe File Operations** - Check file existence sebelum membaca transactions.json
4. **Proper HTTP Status Codes** - 201 untuk success, 400 untuk bad request, 500 untuk server error
5. **Logging** - Console log untuk debugging
6. **NaN Protection** - Check untuk invalid amounts

### Frontend Fixes:
1. **Enhanced Error State** - Menampilkan pesan error spesifik di UI
2. **Better Validation** - Validasi sebelum send request
3. **Console Logging** - Debug info untuk troubleshooting
4. **Required Fields** - Input validation dengan HTML5 required attribute
5. **Error Display** - Error message di dalam form, bukan alert
6. **Success Animation** - Animated success message

## 🧪 Testing Steps

### 1. Connect Wallet
- Buka http://localhost:5173
- Klik "Connect MetaMask"
- Approve connection di MetaMask
- Lihat address dan balance muncul

### 2. Make a Donation
- Klik tab "💝 Make a Donation"
- Lihat statistik donasi (Total, Average, etc)
- Fill form:
  - **Recipient Address**: 0x0000000000000000000000000000000000000000 (atau address lain)
  - **Amount**: 0.01 (atau gunakan quick buttons)
  - **Message**: "Test donation" (optional)
- Klik "🎉 Donate Now"
- Lihat success message jika berhasil

### 3. View Transaction History
- Klik tab "📜 Transaction History"
- Lihat daftar semua donasi dengan:
  - Nomor urutan
  - Tanggal & waktu
  - Amount
  - From/To addresses
  - Pesan (jika ada)
- Gunakan sort options untuk urutkan by:
  - Most Recent (default)
  - Oldest First
  - Highest Amount
  - Lowest Amount

## 🐛 Troubleshooting

### Error: "Failed to process donation"
- **Solusi**: 
  1. Pastikan backend running di port 3001
  2. Cek console browser (F12) untuk error details
  3. Pastikan input fields tidak kosong

### Error: "Invalid amount"
- **Solusi**: 
  1. Amount harus > 0
  2. Gunakan format decimal (0.01, tidak boleh kosong)
  3. Min amount adalah 0.0001

### Donation tidak muncul di history
- **Solusi**:
  1. Tunggu 5 detik (auto-refresh)
  2. Refresh manual (F5)
  3. Cek transactions.json di backend folder

### Backend connection failed
- **Solusi**:
  1. Pastikan backend running: `node index.js` di folder backend
  2. Port 3001 harus tersedia
  3. Cek firewall settings

## 📊 API Endpoints

```
GET  http://localhost:3001/api/transactions  - Get all transactions
GET  http://localhost:3001/api/statistics    - Get statistics
POST http://localhost:3001/api/transactions  - Create new donation
GET  http://localhost:3001/api/health        - Health check
```

## 💾 Data Storage

Semua donasi disimpan di `backend/transactions.json`

Format per transaction:
```json
{
  "id": "tx-1704060000000",
  "from": "0xAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAaAa",
  "to": "0xBbBbBbBbBbBbBbBbBbBbBbBbBbBbBbBbBbBbBbBb",
  "amount": "0.0100",
  "timestamp": 1704060000,
  "message": "Thank you!"
}
```

## 🚀 Running the Application

### Terminal 1 - Backend:
```bash
cd c:\xampp\htdocs\cpmk2-pemweb\backend
node index.js
```

### Terminal 2 - Frontend:
```bash
cd c:\xampp\htdocs\cpmk2-pemweb\frontend
npm run dev
```

### Open in Browser:
- http://localhost:5173 (Frontend)
- http://localhost:3001/api/health (Backend health check)
