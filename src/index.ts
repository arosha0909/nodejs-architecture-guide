import express, { Application } from 'express';
import dotenv from 'dotenv';
import { logger } from './config/logger';
import { errorHandler } from './middleware/error-handler';
import { requestLogger } from './middleware/request-logger';

// Load environment variables
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Node.js Complete Architecture Guide',
    author: 'Arosha RJ',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      examples: '/api/examples'
    }
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
  logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

export default app;
