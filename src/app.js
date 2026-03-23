const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Security middleware
app.use(helmet());

// CORS middleware
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  credentials: true
}));

// Logging middleware
app.use(morgan('combined'));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request validation middleware
app.use((req, res, next) => {
  // Validate Content-Type for POST requests
  if (req.method === 'POST' && !req.is('application/json')) {
    return res.status(400).json({
      error: 'Content-Type must be application/json',
      received: req.get('Content-Type') || 'none'
    });
  }
  next();
});

// Routes

/**
 * Health check endpoint
 * Returns the current status of the API
 */
app.get('/health', (req, res) => {
  const healthCheck = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    version: process.version
  };
  
  res.status(200).json(healthCheck);
});

/**
 * Echo endpoint
 * Returns the request body unchanged
 */
app.post('/echo', (req, res) => {
  try {
    // Validate that request body exists
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        error: 'Request body is required',
        message: 'Please provide a valid JSON body'
      });
    }

    // Return the request body unchanged
    res.status(200).json(req.body);
  } catch (error) {
    // Pass error to error handler
    next(error);
  }
});

// Handle 404 for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: `The requested route ${req.method} ${req.originalUrl} does not exist`,
    availableRoutes: [
      'GET /health',
      'POST /echo'
    ]
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

module.exports = app;