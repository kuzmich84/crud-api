import { log } from 'console';
import type { IUser } from '../types/users.js';
import type { IncomingMessage, ServerResponse } from 'http';
import { v4 as uuidv4 } from 'uuid';
import { User } from '../models/userModel.js';
import { getBody } from '../utils/getBody.js';
import { HttpCode } from '../enums/httpCodes.enum.js';
import { validateCreateUserBody } from '../utils/validateCreateUserBody.js';

export async function getUsers(
  req: IncomingMessage,
  res: ServerResponse
): Promise<void> {
  try {
    const users: IUser[] = await User.findAll();
    res.writeHead(HttpCode.OK, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(users));
  } catch (error) {
    log(error);
    res.writeHead(HttpCode.INTERNAL_SERVER_ERROR, {
      'Content-Type': 'application/json',
    });
    res.end(JSON.stringify({ message: 'Internal Server Error' }));
  }
}

export async function createUser(req: IncomingMessage, res: ServerResponse) {
  try {
    const body = await getBody(req);

    if (typeof body !== 'string') {
      res.writeHead(HttpCode.BAD_REQUEST, {
        'Content-Type': 'application/json',
      });
      res.end(JSON.stringify({ message: 'Invalid request body' }));
      return;
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(body);
    } catch {
      res.writeHead(HttpCode.BAD_REQUEST, {
        'Content-Type': 'application/json',
      });
      res.end(JSON.stringify({ message: 'Invalid JSON' }));
      return;
    }

    const validationError = validateCreateUserBody(parsed);
    if (validationError) {
      res.writeHead(HttpCode.BAD_REQUEST, {
        'Content-Type': 'application/json',
      });
      res.end(JSON.stringify({ message: validationError }));
      return;
    }

    const { username, age, hobbies } = JSON.parse(body);

    const user: IUser = {
      id: uuidv4(),
      username,
      age,
      hobbies,
    };

    const newUser: IUser = await User.create(user);

    res.writeHead(HttpCode.CREATED, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(newUser));
  } catch (error) {
    log(error);
    res.writeHead(HttpCode.INTERNAL_SERVER_ERROR, {
      'Content-Type': 'application/json',
    });
    res.end(JSON.stringify({ message: 'Internal Server Error' }));
  }
}

export async function getUserById(
  req: IncomingMessage,
  res: ServerResponse,
  id: string
): Promise<void> {
  try {
    if (
      !id?.match(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
      )
    ) {
      res.writeHead(HttpCode.BAD_REQUEST, {
        'Content-Type': 'application/json',
      });
      res.end(JSON.stringify({ message: 'Invalid UUID' }));
      return;
    }

    const user: IUser | undefined = await User.findById(id);
    if (!user) {
      res.writeHead(HttpCode.NOT_FOUND, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'User Not Found' }));
      return;
    }
    res.writeHead(HttpCode.OK, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(user));
  } catch (error) {
    log(error);
    res.writeHead(HttpCode.INTERNAL_SERVER_ERROR, {
      'Content-Type': 'application/json',
    });
    res.end(JSON.stringify({ message: 'Internal Server Error' }));
  }
}

export async function updateUser(
  req: IncomingMessage,
  res: ServerResponse,
  id: string
): Promise<void> {
  try {
    if (
      !id?.match(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
      )
    ) {
      res.writeHead(HttpCode.BAD_REQUEST, {
        'Content-Type': 'application/json',
      });
      res.end(JSON.stringify({ message: 'Invalid UUID' }));
      return;
    }

    const existingUser: IUser | undefined = await User.findById(id);

    if (!existingUser) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'User Not Found' }));
    } else {
      const body = await getBody(req);

      if (typeof body !== 'string') {
        res.writeHead(HttpCode.BAD_REQUEST, {
          'Content-Type': 'application/json',
        });
        res.end(JSON.stringify({ message: 'Invalid request body' }));
        return;
      }
      const { username, age, hobbies } = JSON.parse(body);

      const updatedData: IUser = {
        id,
        username: username ?? existingUser.username,
        age: age ?? existingUser.age,
        hobbies: hobbies ?? existingUser.hobbies,
      };

      const updatedUser: IUser | undefined = await User.updateById(
        id,
        updatedData
      );

      if (!updatedUser) {
        res.writeHead(HttpCode.NOT_FOUND, {
          'Content-Type': 'application/json',
        });
        res.end(JSON.stringify({ message: 'User Not Found' }));
        return;
      }

      res.writeHead(HttpCode.OK, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(updatedUser));
    }
  } catch (error) {
    log(error);
    res.writeHead(HttpCode.INTERNAL_SERVER_ERROR, {
      'Content-Type': 'application/json',
    });
    res.end(JSON.stringify({ message: 'Internal Server Error' }));
  }
}

export async function deleteUser(
  req: IncomingMessage,
  res: ServerResponse,
  id: string
): Promise<void> {
  try {
    if (
      !id?.match(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
      )
    ) {
      res.writeHead(HttpCode.BAD_REQUEST, {
        'Content-Type': 'application/json',
      });
      res.end(JSON.stringify({ message: 'Invalid UUID' }));
      return;
    }

    const user: IUser | undefined = await User.findById(id);
    if (!user) {
      res.writeHead(HttpCode.NOT_FOUND, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'User Not Found' }));
    } else {
      await User.deleteById(id);
      res.writeHead(HttpCode.NO_CONTENT, {
        'Content-Type': 'application/json',
      });
      res.end(JSON.stringify({ message: 'User Deleted' }));
    }
  } catch (error) {
    log(error);
    res.writeHead(HttpCode.INTERNAL_SERVER_ERROR, {
      'Content-Type': 'application/json',
    });
    res.end(JSON.stringify({ message: 'Internal Server Error' }));
  }
}
