const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();
let transactions = [];

// Load transactions from file
const TRANSACTIONS_FILE = path.join(__dirname, 'transactions.json');
try {
  if (fs.existsSync(TRANSACTIONS_FILE)) {
    const data = fs.readFileSync(TRANSACTIONS_FILE, 'utf8');
    transactions = JSON.parse(data);
  }
} catch (err) {
  console.error('Error loading transactions:', err);
  transactions = [];
}

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Get all transactions
app.get('/api/transactions', (req, res) => {
  try {
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

// Get statistics
app.get('/api/statistics', (req, res) => {
  try {
    const totalDonations = transactions.length;
    const totalAmount = transactions.reduce((sum, t) => {
      const amt = parseFloat(t.amount || 0);
      return sum + (isNaN(amt) ? 0 : amt);
    }, 0);
    res.json({
      totalDonations,
      totalAmount: totalAmount.toFixed(4),
      averageDonation: totalDonations > 0 ? (totalAmount / totalDonations).toFixed(4) : '0.0000'
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// Create new donation/transaction
app.post('/api/transactions', (req, res) => {
  try {
    const { from, to, amount, message } = req.body;

    // Validate inputs
    if (!from || !to) {
      return res.status(400).json({ error: 'Missing from or to address' });
    }
    
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ error: 'Invalid amount' });
    }

    const newTransaction = {
      id: `tx-${Date.now()}`,
      from: String(from).trim(),
      to: String(to).trim(),
      amount: parsedAmount.toFixed(4),
      timestamp: Math.floor(Date.now() / 1000),
      message: String(message || '').trim().substring(0, 100)
    };

    transactions.unshift(newTransaction);

    // Save to file
    fs.writeFileSync(TRANSACTIONS_FILE, JSON.stringify(transactions, null, 2));

    console.log('New transaction created:', newTransaction.id);
    res.status(201).json(newTransaction);
  } catch (err) {
    console.error('Error creating transaction:', err);
    res.status(500).json({ error: 'Failed to process donation: ' + err.message });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
  console.log(`Transactions file: ${TRANSACTIONS_FILE}`);
});
