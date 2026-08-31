import { test } from '../fixtures/apiFixtures.js';
import { expect } from '@playwright/test';

test('Get authenticated user', async ({ authToken, request }) => {
  const response = await request.get('/auth/me', {
    headers: {
      Authorization: `Bearer ${authToken}`
    }
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.username).toBe('emilys');
});