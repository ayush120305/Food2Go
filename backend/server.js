import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'src', 'data', 'db.json');

// Helper to read / write local JSON db
const readDb = () => {
  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return { addresses: [], orders: [] };
  }
};

const writeDb = (data) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
};

app.use(cors());
app.use(express.json());

// Serve Static Frontend directly from Node.js Express!
const frontendPath = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendPath));

// REST APIs (100% Offline)
app.get('/api/health', (req, res) => {
  res.json({ status: 'active', platform: 'Food2Go', time: new Date() });
});

app.get('/api/addresses', (req, res) => {
  const db = readDb();
  res.json({ success: true, data: db.addresses });
});

app.post('/api/addresses', (req, res) => {
  const db = readDb();
  const newAddr = {
    id: 'addr_' + Date.now(),
    ...req.body
  };
  db.addresses.unshift(newAddr);
  writeDb(db);
  res.status(201).json({ success: true, data: newAddr });
});

app.get('/api/orders', (req, res) => {
  const db = readDb();
  res.json({ success: true, data: db.orders });
});

app.post('/api/orders', (req, res) => {
  const db = readDb();
  const newOrder = {
    id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
    status: 'preparing',
    createdAt: new Date().toISOString(),
    ...req.body
  };
  db.orders.unshift(newOrder);
  writeDb(db);
  res.status(201).json({ success: true, data: newOrder });
});

app.get('/api/orders/:id', (req, res) => {
  const db = readDb();
  const order = db.orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
  res.json({ success: true, data: order });
});

// Fallback to frontend index.html for any unmatched route
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🚀 Food2Go Express Server running at http://localhost:${PORT}`);
  console.log(`📁 Serving local offline frontend from ${frontendPath}`);
  console.log(`======================================================\n`);
});