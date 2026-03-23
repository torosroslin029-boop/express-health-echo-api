# Express Health & Echo API

A lightweight, production-ready Node.js Express API with health check and echo endpoints. Built following Node.js best practices with comprehensive error handling, security middleware, and full test coverage.

## 🚀 Features

- ✅ **Health Check Endpoint** - Monitor API status and system metrics
- 🔄 **Echo Endpoint** - Return request body unchanged for testing
- 🛡️ **Security First** - Helmet, CORS, and input validation
- 📝 **Comprehensive Logging** - Request/response logging with Morgan
- 🚨 **Error Handling** - Centralized error handling with proper HTTP status codes
- 🧪 **100% Test Coverage** - Complete test suite with Jest and Supertest
- 📦 **Production Ready** - Environment configuration and graceful shutdown
- 🔧 **Developer Friendly** - Hot reload, linting, and clear documentation

## 📋 Prerequisites

- Node.js >= 14.0.0
- npm >= 6.0.0

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/express-health-echo-api.git
   cd express-health-echo-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:3000`

## 🏃‍♂️ Quick Start

### Start the server
```bash
# Development mode (with hot reload)
npm run dev

# Production mode
npm start
```

### Run tests
```bash
# Run tests once
npm test

# Run tests in watch mode
npm run test:watch
```

### Code quality
```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix
```

## 📚 API Documentation

### Base URL
```
http://localhost:3000
```

### Endpoints

#### GET /health
Returns the current health status of the API.

**Response (200 OK):**
```json
{
  "status": "ok",
  "timestamp": "2023-08-15T10:30:45.123Z",
  "uptime": 3661.123,
  "memory": {
    "rss": 52428800,
    "heapTotal": 20971520,
    "heapUsed": 18234567,
    "external": 1234567
  },
  "version": "v18.17.0"
}
```

#### POST /echo
Returns the request body unchanged.

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "message": "Hello, World!",
  "data": {
    "any": "valid JSON"
  }
}
```

**Response (200 OK):**
```json
{
  "message": "Hello, World!",
  "data": {
    "any": "valid JSON"
  }
}
```

**Error Responses:**

- **400 Bad Request** - Missing or empty request body
- **400 Bad Request** - Invalid Content-Type (must be application/json)
- **400 Bad Request** - Malformed JSON
- **413 Payload Too Large** - Request body exceeds 10MB limit

### Error Handling

All endpoints return consistent error responses:

```json
{
  "error": "Error message",
  "status": 400,
  "timestamp": "2023-08-15T10:30:45.123Z",
  "path": "/echo"
}
```

## 🧪 Testing

The project includes comprehensive tests covering:

- Health check endpoint functionality
- Echo endpoint with various input scenarios
- Error handling for malformed requests
- Content-Type validation
- 404 handling for non-existent routes

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test -- --coverage
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file based on `.env.example`:

```env
# Server Configuration
PORT=3000
HOST=0.0.0.0
NODE_ENV=development

# CORS Configuration
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001

# Logging
LOG_LEVEL=info
```

### Production Deployment

For production deployment:

1. Set `NODE_ENV=production`
2. Configure appropriate `ALLOWED_ORIGINS`
3. Use a process manager like PM2
4. Set up reverse proxy (nginx)
5. Enable HTTPS

## 🛡️ Security Features

- **Helmet.js** - Sets security-related HTTP headers
- **CORS** - Configurable cross-origin resource sharing
- **Input Validation** - Request body and Content-Type validation
- **Rate Limiting Ready** - Easy to add rate limiting middleware
- **Error Sanitization** - Prevents information leakage in production

## 📝 Logging

- **Morgan** - HTTP request logging
- **Error Logging** - Comprehensive error logging with context
- **Structured Logs** - JSON formatted logs for production

## 🚀 Performance

- **Graceful Shutdown** - Proper handling of SIGTERM and SIGINT
- **Memory Monitoring** - Health endpoint includes memory usage
- **Request Size Limits** - Prevents DoS attacks

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 📞 Support

For questions or issues, please open a GitHub issue or contact [your-email@example.com](mailto:your-email@example.com).