# Environment Variables Guide

## What are Environment Variables?

Environment variables are dynamic values that affect running processes. They're used to:
- Store configuration
- Keep secrets secure
- Manage different environments
- Control application behavior

---

## Using Environment Variables

### Access in Node.js

```typescript
// Read environment variable
const port = process.env.PORT || 3000;
const dbUrl = process.env.DATABASE_URL;
const nodeEnv = process.env.NODE_ENV;

// Check if variable exists
if (!process.env.API_KEY) {
  throw new Error('API_KEY is required');
}
```

---

## .env Files

### Using dotenv

```bash
npm install dotenv
```

```typescript
// Load at app start
import dotenv from 'dotenv';
dotenv.config();

// Now use process.env
const apiKey = process.env.API_KEY;
```

### .env File Format

```bash
# .env
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://localhost:5432/mydb
API_KEY=your_secret_key
DEBUG=app:*

# Comments are allowed
# No spaces around =
# Quotes optional for strings
SECRET="my secret value"
```

---

## Environment-Specific Files

```
.env                # Default
.env.local          # Local overrides (gitignored)
.env.development    # Development
.env.test           # Testing
.env.production     # Production
```

```typescript
// Load specific env file
dotenv.config({ path: `.env.${process.env.NODE_ENV}` });
```

---

## Validation

### Using Joi

```typescript
import Joi from 'joi';

const envSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .required(),
  PORT: Joi.number().default(3000),
  DATABASE_URL: Joi.string().uri().required(),
  API_KEY: Joi.string().required(),
  LOG_LEVEL: Joi.string()
    .valid('error', 'warn', 'info', 'debug')
    .default('info')
}).unknown();

const { error, value: env } = envSchema.validate(process.env);

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

export default env;
```

---

## Best Practices

### 1. Never Commit Secrets

```bash
# .gitignore
.env
.env.local
.env.*.local
```

### 2. Provide Example File

```bash
# .env.example
NODE_ENV=development
PORT=3000
DATABASE_URL=your_database_url_here
API_KEY=your_api_key_here
```

### 3. Document Variables

```markdown
# Environment Variables

## Required
- `DATABASE_URL` - PostgreSQL connection string
- `API_KEY` - External API key

## Optional
- `PORT` - Server port (default: 3000)
- `LOG_LEVEL` - Logging level (default: info)
```

### 4. Use Type-Safe Config

```typescript
interface Config {
  nodeEnv: 'development' | 'production' | 'test';
  port: number;
  database: {
    url: string;
    poolSize: number;
  };
  api: {
    key: string;
    timeout: number;
  };
}

const config: Config = {
  nodeEnv: process.env.NODE_ENV as Config['nodeEnv'],
  port: parseInt(process.env.PORT || '3000'),
  database: {
    url: process.env.DATABASE_URL!,
    poolSize: parseInt(process.env.DB_POOL_SIZE || '10')
  },
  api: {
    key: process.env.API_KEY!,
    timeout: parseInt(process.env.API_TIMEOUT || '5000')
  }
};

export default config;
```

---

## Setting Variables

### Command Line

```bash
# Linux/Mac
export PORT=3000
node app.js

# Windows CMD
set PORT=3000
node app.js

# Windows PowerShell
$env:PORT=3000
node app.js

# Inline (all platforms)
PORT=3000 node app.js
```

### package.json Scripts

```json
{
  "scripts": {
    "dev": "NODE_ENV=development node app.js",
    "prod": "NODE_ENV=production node app.js"
  }
}
```

### cross-env (Cross-platform)

```bash
npm install --save-dev cross-env
```

```json
{
  "scripts": {
    "dev": "cross-env NODE_ENV=development node app.js"
  }
}
```

---

## Common Variables

```bash
# Node.js
NODE_ENV=production
NODE_OPTIONS=--max-old-space-size=4096

# Server
PORT=3000
HOST=0.0.0.0

# Database
DATABASE_URL=postgresql://user:pass@host:5432/db
DB_POOL_MIN=2
DB_POOL_MAX=10

# Redis
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=secret

# Security
JWT_SECRET=your_jwt_secret
ENCRYPTION_KEY=your_encryption_key
SESSION_SECRET=your_session_secret

# External APIs
API_KEY=your_api_key
API_URL=https://api.example.com

# Logging
LOG_LEVEL=info
LOG_FILE=app.log

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=user@example.com
SMTP_PASS=password
```

---

## Security Considerations

1. **Never log secrets**
2. **Rotate keys regularly**
3. **Use different keys per environment**
4. **Encrypt sensitive values**
5. **Limit access to production env**
6. **Use secret management tools** (AWS Secrets Manager, HashiCorp Vault)
7. **Audit environment variable usage**

---

## Deployment

### Docker

```dockerfile
# Pass at runtime
docker run -e PORT=3000 -e NODE_ENV=production myapp

# Use env file
docker run --env-file .env.production myapp
```

### Kubernetes

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  PORT: "3000"
  NODE_ENV: "production"
```

### Cloud Platforms

```bash
# Heroku
heroku config:set API_KEY=your_key

# AWS Elastic Beanstalk
eb setenv API_KEY=your_key

# Vercel
vercel env add API_KEY
```
