const mongoose = require('mongoose');

let connectionPromise = null;

const connectDB = async () => {
  if (connectionPromise) {
    return connectionPromise;
  }

  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB || 'cloud-ask';

  if (!uri) {
    throw new Error(
      'MONGODB_URI is not set. Please configure your MongoDB Atlas connection string.'
    );
  }

  connectionPromise = (async () => {
    const connection = await mongoose.connect(uri, {
      dbName,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    });

    if (connection.connection.readyState !== 1) {
      throw new Error('MongoDB driver connected but readyState is not 1.');
    }

    console.log(
      `[db] MongoDB connection established (db: ${connection.connection.db.databaseName}).`
    );
    return connection;
  })();

  return connectionPromise;
};

module.exports = {
  connectDB,
};

