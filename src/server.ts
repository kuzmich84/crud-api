import { log } from 'node:console';
import http from 'node:http';
import {
  createUser,
  deleteUser,
  getUserById,
  getUsers,
  updateUser,
} from './controllers/controllerUser.js';
import { HttpCode } from './enums/httpCodes.enum.js';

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
        res.writeHead(HttpCode.BAD_REQUEST, {
          'Content-Type': 'application/json',
        });
        res.end(JSON.stringify({ message: 'Invalid UUID' }));
        return;
      }
      return getUserById(req, res, id);
    }

    if (req.url && req.url.startsWith('/api/users/') && req.method === 'PUT') {
      const id = req.url.split('/')[3];
      if (!id) {
        res.writeHead(HttpCode.BAD_REQUEST, {
          'Content-Type': 'application/json',
        });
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
        res.writeHead(HttpCode.BAD_REQUEST, {
          'Content-Type': 'application/json',
        });
        res.end(JSON.stringify({ message: 'Invalid UUID' }));
        return;
      }
      return deleteUser(req, res, id);
    }

    res.writeHead(HttpCode.NOT_FOUND, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Route Not Found' }));
  } catch (error) {
    log(error);
    res.writeHead(HttpCode.INTERNAL_SERVER_ERROR, {
      'Content-Type': 'application/json',
    });
    res.end(JSON.stringify({ message: 'Internal Server Error' }));
  }
});

export { server };
