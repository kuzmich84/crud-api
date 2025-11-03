import dotenv from 'dotenv';
import { log } from 'node:console';
import http from 'node:http';
import { users } from './data/users.ts';
dotenv.config();

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/users' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(users));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Route Not Found' }));
});

server.listen(PORT, () => {
  log(`Server is running on port ${PORT}`);
});
