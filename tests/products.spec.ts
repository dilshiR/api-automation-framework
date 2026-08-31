import { test } from '../fixtures/apiFixtures.js';
import { expect } from '@playwright/test';
import { productSchema } from '../schemas/productSchema.js';
import type { Product } from '../types/product.js';

test('GET product by ID', async ({ productsApi }) => {
    const response = await productsApi.getProduct(1);

    expect(response.status()).toBe(200);

    const body: Product = await response.json();

    expect(body.id).toBe(1);
    expect(body.title).toBe('Essence Mascara Lash Princess');
    expect(body.price).toBe(9.99);

    productSchema.parse(body);
});

test('GET invalid product ID', async ({ request }) => {
    const response = await request.get('/products/99999');

    expect(response.status()).toBe(404);

    const body = await response.json();

    expect(body).toEqual({
        message: "Product with id '99999' not found"
    });
});

test('Search products using query parameter', async ({ productsApi }) => {
    const response = await productsApi.searchProducts('phone');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body.products)).toBe(true);
    expect(body.products.length).toBeGreaterThan(0);
});

test('Create a product', async ({ productsApi }) => {
    const response = await productsApi.createProduct(
        'QA Automation Laptop',
        1200
    );


    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe('QA Automation Laptop');
    expect(body.price).toBe(1200);
    expect(typeof body.id).toBe('number');
});

test('Update product price', async ({ productsApi }) => {
    const response = await productsApi.updateProductPrice(1, 500);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.price).toBe(500);
    expect(body.id).toBe(1);
});

test('Delete product', async ({ productsApi }) => {
    const response = await productsApi.deleteProduct(1);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.isDeleted).toBe(true);

});

test('Create product without title', async ({ productsApi }) => {
    const response = await productsApi.createProduct('', 1200);

    console.log(response.status());
    console.log(await response.json());
});
