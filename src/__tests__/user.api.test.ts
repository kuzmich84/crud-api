import request from 'supertest';
import { server } from '../server.js';

let createdUserId = '';

const testUser = {
  username: 'testuser',
  age: 25,
  hobbies: ['reading', 'gaming'],
};

describe('Scenario 1 create and delete users correct', () => {
  it('should return 200 and empty array: GET /api/users when no users exist', async () => {
    await request(server)
      .get('/api/users')
      .expect('Content-Type', /json/)
      .expect(200, []);
  });

  const newUser = testUser;

  it('should return 201 and created user: POST /api/users', async () => {
    const response = await request(server)
      .post('/api/users')
      .send(newUser)
      .expect('Content-Type', /json/)
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.username).toBe(newUser.username);
    expect(response.body.age).toBe(newUser.age);
    expect(response.body.hobbies).toEqual(newUser.hobbies);

    createdUserId = response.body.id;
  });

  it('should return 200 and user by ID: GET /api/users/:id', async () => {
    await request(server)
      .get(`/api/users/${createdUserId}`)
      .expect('Content-Type', /json/)
      .expect(200, {
        id: createdUserId,
        username: newUser.username,
        age: newUser.age,
        hobbies: newUser.hobbies,
      });
  });

  it('should return 200 and delete user: DELETE /api/users/:id', async () => {
    await request(server).delete(`/api/users/${createdUserId}`).expect(204);
  });

  it('should return 404 when getting deleted user: GET /api/users/:id', async () => {
    await request(server)
      .get(`/api/users/${createdUserId}`)
      .expect('Content-Type', /json/)
      .expect(404, { message: 'User Not Found' });
  });
});

describe('Scenario 2 update user', () => {
  let userIdToUpdate = '';

  const userToCreate = testUser;

  const updatedUserData = {
    username: 'updateduser',
    age: 31,
    hobbies: ['traveling', 'cooking'],
  };

  it('should create a user to update', async () => {
    const response = await request(server)
      .post('/api/users')
      .send(userToCreate)
      .expect(201);

    userIdToUpdate = response.body.id;
  });

  it('should return 200 and updated user: PUT /api/users/:id', async () => {
    await request(server)
      .put(`/api/users/${userIdToUpdate}`)
      .send(updatedUserData)
      .expect('Content-Type', /json/)
      .expect(200, {
        id: userIdToUpdate,
        username: updatedUserData.username,
        age: updatedUserData.age,
        hobbies: updatedUserData.hobbies,
      });
  });

  it('should clean up by deleting the updated user', async () => {
    await request(server).delete(`/api/users/${userIdToUpdate}`).expect(204);
  });
});

describe('Scenario 3 handle non-existent user operations', () => {
  const nonExistentUserId = '4b32f5bb-dfa8-4d4e-9a1c-c9d6bfa1355d';

  it('should return 404 when getting a non-existent user', async () => {
    await request(server)
      .get(`/api/users/${nonExistentUserId}`)
      .expect('Content-Type', /json/)
      .expect(404, { message: 'User Not Found' });
  });

  it('should return 404 when updating a non-existent user', async () => {
    const updatedData = {
      username: 'nonexistent',
      age: 40,
      hobbies: [],
    };

    await request(server)
      .put(`/api/users/${nonExistentUserId}`)
      .send(updatedData)
      .expect('Content-Type', /json/)
      .expect(404, { message: 'User Not Found' });
  });

  it('should return 404 when deleting a non-existent user', async () => {
    await request(server)
      .delete(`/api/users/${nonExistentUserId}`)
      .expect('Content-Type', /json/)
      .expect(404, { message: 'User Not Found' });
  });

  it('should return 404 for unknown route', async () => {
    await request(server)
      .get('/api/unknown')
      .expect('Content-Type', /json/)
      .expect(404, { message: 'Route Not Found' });
  });
});
