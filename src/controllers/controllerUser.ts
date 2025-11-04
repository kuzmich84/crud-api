import { log } from 'console';
import type { IUser } from '../types/users.js';
import type { IncomingMessage, ServerResponse } from 'http';
import { v4 as uuidv4 } from 'uuid';
import { User } from '../models/userModel.js';

export async function getUsers(
  req: IncomingMessage,
  res: ServerResponse
): Promise<void> {
  try {
    const users: IUser[] = await User.findAll();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(users));
  } catch (error) {
    log(error);
  }
}

export async function createUser(req: IncomingMessage, res: ServerResponse) {
  try {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', async () => {
      const { username, age, hobbies } = JSON.parse(body);

      const user: IUser = {
        id: uuidv4(),
        username,
        age,
        hobbies,
      };

      const newUser: IUser = await User.create(user);

      res.writeHead(201, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(newUser));
    });
  } catch (error) {
    log(error);
  }
}
