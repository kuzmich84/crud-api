import dotenv from 'dotenv';
import { log } from 'node:console';
import http from 'node:http';
import {
  createUser,
  deleteUser,
  getUserById,
  getUsers,
  updateUser,
} from './controllers/controllerUser.js';

dotenv.config();

const PORT = process.env.PORT || 4000;

const server = http.createServer((req, res) => {
  try {
    if (req.url === '/api/users' && req.method === 'GET') {
      return getUsers(req, res);
    }

    if (req.url === '/api/users' && req.method === 'POST') {
      return createUser(req, res);
    }

    if (req.url && req.url.startsWith('/api/users/') && req.method === 'GET') {
      const id = req.url.split('/')[3];
      if (!id) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Invalid UUID' }));
        return;
      }
      return getUserById(req, res, id);
    }

    if (req.url && req.url.startsWith('/api/users/') && req.method === 'PUT') {
      const id = req.url.split('/')[3];
      if (!id) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Invalid UUID' }));
        return;
      }
      return updateUser(req, res, id);
    }

    if (
      req.url &&
      req.url.startsWith('/api/users/') &&
      req.method === 'DELETE'
    ) {
      const id = req.url.split('/')[3];
      if (!id) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Invalid UUID' }));
        return;
      }
      return deleteUser(req, res, id);
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Route Not Found' }));
  } catch (error) {
    log(error);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Internal Server Error' }));
  }
});

server.listen(PORT, () => {
  log(`Server is running on port ${PORT}`);
});
