import http from 'http';
import { Server } from 'socket.io';
import app from './app.js';
import { connectDB } from './config/database.js';
import { ENV } from './config/environment.js';

const server = http.createServer(app);

// Zero-budget real-time Socket.io
const io = new Server(server, {
  cors: {
    origin: ENV.CLIENT_URL,
    methods: ['GET', 'POST']
  }
});

// Attach socket instance to express app
app.set('io', io);

io.on('connection', (socket) => {
  console.log(`[Socket.io] Client connected: ${socket.id}`);

  // Join dedicated order tracking room
  socket.on('join_order_room', (orderId) => {
    socket.join(orderId);
    console.log(`[Socket.io] Client ${socket.id} joined room for order: ${orderId}`);
  });

  socket.on('disconnect', () => {
    console.log(`[Socket.io] Client disconnected: ${socket.id}`);
  });
});

// Start Server
const startServer = async () => {
  await connectDB();
  server.listen(ENV.PORT, () => {
    console.log(`🚀 [Food2Go Server] Running on http://localhost:${ENV.PORT} in ${ENV.NODE_ENV} mode`);
  });
};

startServer();