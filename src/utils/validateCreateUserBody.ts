export function validateCreateUserBody(body: unknown): string | null {
  if (!body || typeof body !== 'object') {
    return 'Request body is required and must be an object';
  }

  const data = body as Record<string, unknown>;

  if (!('username' in data)) {
    return 'Field "username" is required';
  }
  if (typeof data.username !== 'string') {
    return 'Field "username" must be a string';
  }

  if (!('age' in data)) {
    return 'Field "age" is required';
  }
  if (typeof data.age !== 'number' || !Number.isInteger(data.age)) {
    return 'Field "age" must be an integer number';
  }

  if (!('hobbies' in data)) {
    return 'Field "hobbies" is required';
  }
  if (!Array.isArray(data.hobbies)) {
    return 'Field "hobbies" must be an array';
  }
  if (!data.hobbies.every(h => typeof h === 'string')) {
    return 'Each hobby must be a string';
  }

  return null;
}
