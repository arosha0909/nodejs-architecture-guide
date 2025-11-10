# HTTP & Networking in Node.js

## HTTP Module

### Creating HTTP Server

```typescript
import http from 'http';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello World');
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

### Making HTTP Requests

```typescript
import http from 'http';

const options = {
  hostname: 'api.example.com',
  port: 80,
  path: '/data',
  method: 'GET'
};

const req = http.request(options, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log(JSON.parse(data));
  });
});

req.on('error', (error) => {
  console.error(error);
});

req.end();
```

---

## HTTPS Module

```typescript
import https from 'https';
import fs from 'fs';

const options = {
  key: fs.readFileSync('private-key.pem'),
  cert: fs.readFileSync('certificate.pem')
};

const server = https.createServer(options, (req, res) => {
  res.writeHead(200);
  res.end('Secure connection');
});

server.listen(443);
```

---

## URL Parsing

```typescript
import { URL } from 'url';

const myURL = new URL('https://example.com:8080/path?query=value#hash');

console.log(myURL.protocol);  // 'https:'
console.log(myURL.hostname);  // 'example.com'
console.log(myURL.port);      // '8080'
console.log(myURL.pathname);  // '/path'
console.log(myURL.search);    // '?query=value'
console.log(myURL.hash);      // '#hash'
```

---

## Query Strings

```typescript
import querystring from 'querystring';

const params = querystring.parse('name=John&age=30');
console.log(params); // { name: 'John', age: '30' }

const str = querystring.stringify({ name: 'John', age: 30 });
console.log(str); // 'name=John&age=30'
```

---

## DNS Module

```typescript
import dns from 'dns/promises';

// Resolve hostname to IP
const addresses = await dns.resolve4('google.com');
console.log(addresses);

// Reverse lookup
const hostnames = await dns.reverse('8.8.8.8');
console.log(hostnames);
```

---

## Net Module (TCP)

### TCP Server

```typescript
import net from 'net';

const server = net.createServer((socket) => {
  console.log('Client connected');
  
  socket.on('data', (data) => {
    console.log('Received:', data.toString());
    socket.write('Echo: ' + data);
  });
  
  socket.on('end', () => {
    console.log('Client disconnected');
  });
});

server.listen(8080);
```

### TCP Client

```typescript
import net from 'net';

const client = net.createConnection({ port: 8080 }, () => {
  console.log('Connected to server');
  client.write('Hello Server');
});

client.on('data', (data) => {
  console.log(data.toString());
  client.end();
});
```

---

## WebSockets

```typescript
import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (ws) => {
  console.log('Client connected');
  
  ws.on('message', (message) => {
    console.log('Received:', message);
    ws.send('Echo: ' + message);
  });
  
  ws.on('close', () => {
    console.log('Client disconnected');
  });
});
```

---

## Best Practices

1. **Use Keep-Alive** for HTTP connections
2. **Implement timeouts** to prevent hanging
3. **Handle errors** properly
4. **Use connection pooling** for efficiency
5. **Validate URLs** before making requests
6. **Use HTTPS** in production
7. **Implement rate limiting**
8. **Monitor connection count**
