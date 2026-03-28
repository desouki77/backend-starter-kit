const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');
const config = require('./config/env');

/**
 * Builds the Express application: security headers, parsing, routes, 404, errors.
 * server.js imports this and calls listen() after the database is connected.
 */
const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

if (config.nodeEnv !== 'test') {
  app.use(morgan(config.nodeEnv === 'production' ? 'combined' : 'dev'));
}

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.use('/api', routes);

app.use((req, res, next) => {
  res.status(404).json({ success: false, message: `Cannot ${req.method} ${req.path}` });
});

app.use(errorHandler);

module.exports = app;
