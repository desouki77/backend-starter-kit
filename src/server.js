const app = require('./app');
const config = require('./config/env');
const { connectDatabase } = require('./config/db');

/**
 * Entry point: load env, connect MongoDB, start HTTP server.
 */
async function start() {
  try {
    await connectDatabase();
    app.listen(config.port, () => {
      console.log(`Server listening on http://localhost:${config.port}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
