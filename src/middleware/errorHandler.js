/**
 * Global error handling middleware
 * Handles all errors that occur in the application
 */
const errorHandler = (err, req, res, next) => {
  console.error('🚨 Error occurred:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    timestamp: new Date().toISOString()
  });

  // Default error
  let error = {
    message: err.message || 'Internal Server Error',
    status: err.status || 500
  };

  // Handle specific error types
  if (err.type === 'entity.parse.failed') {
    error = {
      message: 'Invalid JSON format',
      status: 400,
      details: 'Request body contains malformed JSON'
    };
  }

  if (err.type === 'entity.too.large') {
    error = {
      message: 'Request entity too large',
      status: 413,
      details: 'Request body exceeds maximum size limit'
    };
  }

  // Mongoose validation errors (if using MongoDB)
  if (err.name === 'ValidationError') {
    error = {
      message: 'Validation Error',
      status: 400,
      details: Object.values(err.errors).map(val => val.message)
    };
  }

  // JWT errors (if using authentication)
  if (err.name === 'JsonWebTokenError') {
    error = {
      message: 'Invalid token',
      status: 401
    };
  }

  if (err.name === 'TokenExpiredError') {
    error = {
      message: 'Token expired',
      status: 401
    };
  }

  // Don't expose error details in production
  const response = {
    error: error.message,
    status: error.status,
    timestamp: new Date().toISOString(),
    path: req.path
  };

  // Add error details in development
  if (process.env.NODE_ENV === 'development') {
    response.details = error.details;
    response.stack = err.stack;
  }

  res.status(error.status).json(response);
};

module.exports = errorHandler;