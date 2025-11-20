require('dotenv').config();

const app = require('./app');
const { connectDB } = require('./config/db');

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    const connected = await connectDB();
    if (!connected) {
      console.warn(
        '[server] No MongoDB URI provided. Using in-memory question store.'
      );
    }
    app.listen(PORT, () => {
      console.log(`API ready on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

