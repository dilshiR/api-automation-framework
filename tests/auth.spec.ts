import { test, expect } from '@playwright/test';
import { invalidUser, validUser } from '../test-data/authData.js';

test('Login with valid credentials', async ({ request }) => {
    const response = await request.post('/auth/login', {
        data: validUser
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(typeof body.accessToken).toBe('string');
    expect(body.accessToken.length).toBeGreaterThan(0);
    const token = body.accessToken;
    const meResponse = await request.get('/auth/me', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    expect(meResponse.status()).toBe(200);
    const meBody = await meResponse.json();
    expect(meBody.username).toBe('emilys');


});

test('Login with invalid credentials', async ({ request }) => {
    const response = await request.post('/auth/login', {
        data: invalidUser
    });

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body.message).toBe('Invalid credentials');
});