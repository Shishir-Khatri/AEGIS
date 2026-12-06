const mongoose = require('mongoose');

async function connectDB(uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/aegis') {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  await mongoose.connect(uri);
  return mongoose.connection;
}

async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

module.exports = { connectDB, disconnectDB };
