# Security Best Practices

## Table of Contents
1. [Input Validation](#input-validation)
2. [Authentication & Authorization](#authentication--authorization)
3. [Data Protection](#data-protection)
4. [Dependency Security](#dependency-security)
5. [Common Vulnerabilities](#common-vulnerabilities)

---

## Input Validation

### 1. Validate All Input

```typescript
import Joi from 'joi';

const userSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).required(),
  name: Joi.string().min(2).max(50).required(),
  age: Joi.number().integer().min(18).max(120)
});

app.post('/users', (req, res) => {
  const { error, value } = userSchema.validate(req.body);
  
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  
  // Process validated data
});
```

### 2. Sanitize Input

```typescript
import mongoSanitize from 'express-mongo-sanitize';
import xss from 'xss-clean';

// Prevent NoSQL injection
app.use(mongoSanitize());

// Prevent XSS attacks
app.use(xss());
```

---

## Authentication & Authorization

### 1. Password Hashing

```typescript
import bcrypt from 'bcrypt';

// Hash password
async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12;
  return await bcrypt.hash(password, saltRounds);
}

// Verify password
async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}
```

### 2. JWT Tokens

```typescript
import jwt from 'jsonwebtoken';

// Generate token
function generateToken(userId: number): string {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET!,
    { expiresIn: '1h' }
  );
}

// Verify token
function verifyToken(token: string) {
  try {
    return jwt.verify(token, process.env.JWT_SECRET!);
  } catch (error) {
    throw new Error('Invalid token');
  }
}

// Middleware
function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    req.user = verifyToken(token);
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
}
```

### 3. Rate Limiting

```typescript
import rateLimit from 'express-rate-limit';

// General rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP'
});

// Strict rate limiter for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  skipSuccessfulRequests: true
});

app.use('/api/', limiter);
app.use('/auth/', authLimiter);
```

---

## Data Protection

### 1. Environment Variables

```typescript
import dotenv from 'dotenv';
dotenv.config();

// ✅ Good
const config = {
  dbUrl: process.env.DATABASE_URL,
  apiKey: process.env.API_KEY,
  jwtSecret: process.env.JWT_SECRET
};

// ❌ Bad: Hardcoded secrets
const config = {
  dbUrl: 'mongodb://user:password@localhost:27017/db',
  apiKey: 'sk_live_abc123'
};
```

### 2. Encryption

```typescript
import crypto from 'crypto';

const algorithm = 'aes-256-gcm';
const key = crypto.scryptSync(process.env.ENCRYPTION_KEY!, 'salt', 32);

function encrypt(text: string): string {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  const authTag = cipher.getAuthTag();
  
  return `${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted}`;
}

function decrypt(encryptedData: string): string {
  const [ivHex, authTagHex, encrypted] = encryptedData.split(':');
  
  const iv = Buffer.from(ivHex, 'hex');
  const authTag = Buffer.from(authTagHex, 'hex');
  
  const decipher = crypto.createDecipheriv(algorithm, key, iv);
  decipher.setAuthTag(authTag);
  
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  
  return decrypted;
}
```

### 3. HTTPS Only

```typescript
// Redirect HTTP to HTTPS
app.use((req, res, next) => {
  if (req.secure || process.env.NODE_ENV === 'development') {
    next();
  } else {
    res.redirect(`https://${req.headers.host}${req.url}`);
  }
});

// Strict Transport Security
app.use((req, res, next) => {
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});
```

---

## Dependency Security

### 1. Regular Audits

```bash
# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# Force fix (may break things)
npm audit fix --force
```

### 2. Keep Dependencies Updated

```bash
# Check outdated packages
npm outdated

# Update packages
npm update

# Update to latest (breaking changes)
npm install package@latest
```

### 3. Use Lock Files

```bash
# Commit package-lock.json or yarn.lock
git add package-lock.json
git commit -m "Update dependencies"
```

---

## Common Vulnerabilities

### 1. SQL Injection

```typescript
// ❌ Bad: SQL injection vulnerable
const query = `SELECT * FROM users WHERE email = '${req.body.email}'`;

// ✅ Good: Parameterized query
const query = 'SELECT * FROM users WHERE email = $1';
const result = await db.query(query, [req.body.email]);
```

### 2. NoSQL Injection

```typescript
// ❌ Bad: NoSQL injection vulnerable
const user = await User.findOne({ email: req.body.email });

// ✅ Good: Validate and sanitize
import mongoSanitize from 'express-mongo-sanitize';
app.use(mongoSanitize());

const userSchema = Joi.object({
  email: Joi.string().email().required()
});
```

### 3. Cross-Site Scripting (XSS)

```typescript
import helmet from 'helmet';
import xss from 'xss-clean';

// Set security headers
app.use(helmet());

// Sanitize user input
app.use(xss());

// Content Security Policy
app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    styleSrc: ["'self'", "'unsafe-inline'"],
    scriptSrc: ["'self'"],
    imgSrc: ["'self'", 'data:', 'https:']
  }
}));
```

### 4. Cross-Site Request Forgery (CSRF)

```typescript
import csrf from 'csurf';

const csrfProtection = csrf({ cookie: true });

app.get('/form', csrfProtection, (req, res) => {
  res.render('form', { csrfToken: req.csrfToken() });
});

app.post('/process', csrfProtection, (req, res) => {
  // Process form
});
```

### 5. Command Injection

```typescript
// ❌ Bad: Command injection vulnerable
const { exec } = require('child_process');
exec(`ls ${req.body.directory}`);

// ✅ Good: Validate and use safe alternatives
import { readdir } from 'fs/promises';

const allowedDirs = ['/tmp', '/var/log'];
if (!allowedDirs.includes(req.body.directory)) {
  throw new Error('Invalid directory');
}

const files = await readdir(req.body.directory);
```

---

## Security Headers

```typescript
import helmet from 'helmet';

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"]
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  },
  frameguard: {
    action: 'deny'
  },
  noSniff: true,
  xssFilter: true
}));
```

---

## Logging & Monitoring

```typescript
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'security.log', level: 'warn' })
  ]
});

// Log security events
app.use((req, res, next) => {
  logger.info('Request', {
    method: req.method,
    url: req.url,
    ip: req.ip,
    userAgent: req.get('user-agent')
  });
  next();
});

// Log failed authentication attempts
function logFailedAuth(email: string, ip: string) {
  logger.warn('Failed authentication', { email, ip });
}
```

---

## Checklist

- [ ] Validate all user input
- [ ] Sanitize data before storage
- [ ] Use parameterized queries
- [ ] Hash passwords with bcrypt
- [ ] Implement rate limiting
- [ ] Use HTTPS in production
- [ ] Set security headers
- [ ] Keep dependencies updated
- [ ] Regular security audits
- [ ] Implement proper logging
- [ ] Use environment variables
- [ ] Enable CORS properly
- [ ] Implement CSRF protection
- [ ] Use secure session management
- [ ] Regular backups
