import { test as base } from '@playwright/test';
import { ProductsApi } from '../api/ProductsApi.js';
import { validUser } from '../test-data/authData.js';

export const test = base.extend<{ authToken: string, productsApi: ProductsApi }>({
    authToken: async ({ request }, use) => {
        const response = await request.post('/auth/login', {
            data: validUser
        });

        const body = await response.json();
        const token = body.accessToken;

        await use(token);

    },
    productsApi: async ({ request }, use) => {
        const productsApi = new ProductsApi(request);

        await use(productsApi);
    }
});