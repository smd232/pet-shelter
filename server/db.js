const mongoose = require('mongoose');

let connection; // reuse one connection

function connectDB() {
  if (!connection) {
    connection = mongoose.connect(process.env.MONGO_URI).catch((err) => {
      connection = null; // allow a retry
      throw err;
    });
  }
  return connection;
}

module.exports = connectDB;