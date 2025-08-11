import { test, expect } from '@playwright/test';
import type { AddressInfo } from 'net';
import app from '../../src/app';

let server: import('http').Server;
let baseURL = '';

test.beforeAll(async () => {
  server = app.listen(0);
  await new Promise<void>((resolve) => server.once('listening', () => resolve()));
  const address = server.address() as AddressInfo | string | null;
  if (!address || typeof address === 'string') {
    throw new Error('Failed to determine server address');
  }
  baseURL = `http://127.0.0.1:${address.port}`;
});

test.afterAll(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((err?: Error) => (err ? reject(err) : resolve()));
  });
});

test('login returns a JWT token after successful signup', async ({ request }) => {
  const email = 'user@example.com';
  const password = 'StrongPassw0rd!';

  const signupResponse = await request.post(`${baseURL}/api/auth/signup`, {
    data: { email, password },
  });
  expect(signupResponse.status()).toBe(201);
  const signupBody = await signupResponse.json();
  expect(signupBody).toEqual({ message: 'user created' });

  const loginResponse = await request.post(`${baseURL}/api/auth/logine`, {
    data: { email, password },
  });
  expect(loginResponse.status()).toBe(200);
  expect(loginResponse.ok()).toBeTruthy();
  const loginBody = await loginResponse.json();
  expect(loginBody).toHaveProperty('token');
  expect(typeof loginBody.token).toBe('string');
  expect(loginBody.token.length).toBeGreaterThan(10);
});


