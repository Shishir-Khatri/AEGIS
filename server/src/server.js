require('dotenv').config();
const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');
const { connectDB } = require('./config/db');
const { seedDemoUsers } = require('./utils/seedDemoUsers');

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
  },
});

io.on('connection', (socket) => {
  console.log(`Socket connected: ${socket.id}`);
  socket.on('disconnect', () => {
    console.log(`Socket disconnected: ${socket.id}`);
  });
});

async function start() {
  try {
    await connectDB();
    console.log('Connected to MongoDB');
    await seedDemoUsers();
    console.log('Demo auth users verified');
    server.listen(PORT, () => {
      console.log(`AEGIS server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start AEGIS server:', err.message);
    process.exit(1);
  }
}

start();
