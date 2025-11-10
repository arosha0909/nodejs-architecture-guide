# Deployment Guide

## Table of Contents
1. [Production Checklist](#production-checklist)
2. [Environment Setup](#environment-setup)
3. [Docker Deployment](#docker-deployment)
4. [PM2 Deployment](#pm2-deployment)
5. [Cloud Platforms](#cloud-platforms)
6. [Monitoring](#monitoring)

---

## Production Checklist

### Security
- [ ] Environment variables configured
- [ ] Secrets not in code
- [ ] HTTPS enabled
- [ ] Security headers set
- [ ] Rate limiting enabled
- [ ] Input validation implemented
- [ ] Dependencies audited

### Performance
- [ ] Clustering enabled
- [ ] Caching implemented
- [ ] Compression enabled
- [ ] Database indexes created
- [ ] Connection pooling configured

### Reliability
- [ ] Error handling implemented
- [ ] Logging configured
- [ ] Health checks added
- [ ] Graceful shutdown implemented
- [ ] Auto-restart configured

### Monitoring
- [ ] Application monitoring
- [ ] Error tracking
- [ ] Performance monitoring
- [ ] Log aggregation
- [ ] Alerts configured

---

## Environment Setup

### Environment Variables

```bash
# .env.production
NODE_ENV=production
PORT=3000

# Database
DATABASE_URL=postgresql://user:pass@host:5432/db
DATABASE_POOL_SIZE=20

# Redis
REDIS_URL=redis://host:6379

# Security
JWT_SECRET=your-secret-key
ENCRYPTION_KEY=your-encryption-key

# Monitoring
LOG_LEVEL=error
SENTRY_DSN=your-sentry-dsn

# Performance
CLUSTER_WORKERS=4
MAX_MEMORY=4096
```

### Configuration Management

```typescript
// config/production.ts
export default {
  server: {
    port: parseInt(process.env.PORT || '3000'),
    host: '0.0.0.0'
  },
  database: {
    url: process.env.DATABASE_URL,
    pool: {
      min: 2,
      max: parseInt(process.env.DATABASE_POOL_SIZE || '20')
    }
  },
  cache: {
    url: process.env.REDIS_URL,
    ttl: 3600
  },
  logging: {
    level: process.env.LOG_LEVEL || 'error',
    format: 'json'
  }
};
```

---

## Docker Deployment

### Dockerfile

```dockerfile
# Multi-stage build
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY tsconfig.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY src ./src

# Build TypeScript
RUN npm run build

# Production image
FROM node:18-alpine

WORKDIR /app

# Copy built files
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

USER nodejs

EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

CMD ["node", "dist/index.js"]
```

### docker-compose.yml

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://postgres:password@db:5432/myapp
      - REDIS_URL=redis://redis:6379
    depends_on:
      - db
      - redis
    restart: unless-stopped
    deploy:
      replicas: 2
      resources:
        limits:
          cpus: '1'
          memory: 512M

  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_DB=myapp
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - app
    restart: unless-stopped

volumes:
  postgres_data:
```

### Build and Run

```bash
# Build image
docker build -t nodejs-app .

# Run container
docker run -d -p 3000:3000 --name nodejs-app nodejs-app

# Using docker-compose
docker-compose up -d

# View logs
docker-compose logs -f app

# Scale services
docker-compose up -d --scale app=4
```

---

## PM2 Deployment

### ecosystem.config.js

```javascript
module.exports = {
  apps: [{
    name: 'nodejs-app',
    script: './dist/index.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    merge_logs: true,
    max_memory_restart: '1G',
    autorestart: true,
    max_restarts: 10,
    min_uptime: '10s',
    listen_timeout: 3000,
    kill_timeout: 5000
  }]
};
```

### PM2 Commands

```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start ecosystem.config.js

# Monitor
pm2 monit

# View logs
pm2 logs

# Restart
pm2 restart nodejs-app

# Stop
pm2 stop nodejs-app

# Delete
pm2 delete nodejs-app

# Save configuration
pm2 save

# Startup script
pm2 startup
```

---

## Cloud Platforms

### AWS Elastic Beanstalk

```bash
# Install EB CLI
pip install awsebcli

# Initialize
eb init

# Create environment
eb create production

# Deploy
eb deploy

# View logs
eb logs
```

### Heroku

```bash
# Login
heroku login

# Create app
heroku create nodejs-app

# Set environment variables
heroku config:set NODE_ENV=production

# Deploy
git push heroku main

# View logs
heroku logs --tail

# Scale
heroku ps:scale web=2
```

### DigitalOcean App Platform

```yaml
# .do/app.yaml
name: nodejs-app
services:
  - name: web
    github:
      repo: username/nodejs-app
      branch: main
    build_command: npm run build
    run_command: npm start
    environment_slug: node-js
    instance_count: 2
    instance_size_slug: basic-xs
    envs:
      - key: NODE_ENV
        value: production
    health_check:
      http_path: /health
```

---

## Nginx Configuration

```nginx
# nginx.conf
upstream nodejs_app {
    least_conn;
    server app:3000 max_fails=3 fail_timeout=30s;
}

server {
    listen 80;
    server_name example.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name example.com;

    ssl_certificate /etc/nginx/ssl/cert.pem;
    ssl_certificate_key /etc/nginx/ssl/key.pem;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript;

    location / {
        proxy_pass http://nodejs_app;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    location /health {
        access_log off;
        proxy_pass http://nodejs_app;
    }
}
```

---

## Monitoring

### Application Monitoring

```typescript
// monitoring.ts
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0
});

// Error tracking
app.use(Sentry.Handlers.errorHandler());

// Performance monitoring
app.use((req, res, next) => {
  const transaction = Sentry.startTransaction({
    op: 'http',
    name: `${req.method} ${req.path}`
  });
  
  res.on('finish', () => {
    transaction.finish();
  });
  
  next();
});
```

### Health Checks

```typescript
app.get('/health', (req, res) => {
  const health = {
    uptime: process.uptime(),
    timestamp: Date.now(),
    status: 'healthy',
    checks: {
      database: 'ok',
      redis: 'ok',
      memory: process.memoryUsage()
    }
  };
  
  res.json(health);
});
```

### Logging

```typescript
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}
```

---

## Graceful Shutdown

```typescript
const server = app.listen(PORT);

process.on('SIGTERM', () => {
  logger.info('SIGTERM received, closing server gracefully');
  
  server.close(() => {
    logger.info('Server closed');
    
    // Close database connections
    db.close().then(() => {
      logger.info('Database connections closed');
      process.exit(0);
    });
  });
  
  // Force shutdown after 30 seconds
  setTimeout(() => {
    logger.error('Forced shutdown');
    process.exit(1);
  }, 30000);
});
```

---

## Backup Strategy

```bash
# Database backup
pg_dump $DATABASE_URL > backup-$(date +%Y%m%d).sql

# Automated backups
0 2 * * * /usr/local/bin/backup.sh
```
