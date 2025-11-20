require('dotenv').config();

const app = require('./src/app');
const { connectDB } = require('./src/config/db');

let readyPromise;

module.exports = async (req, res) => {
  if (!readyPromise) {
    readyPromise = connectDB();
  }
  await readyPromise;
  return app(req, res);
};

