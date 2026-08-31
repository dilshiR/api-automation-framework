import type { APIRequestContext } from '@playwright/test';

export class ProductsApi {
    constructor(private request: APIRequestContext) { }

    async getProduct(productId: number) {
        return await this.request.get(`/products/${productId}`);
    }

    async createProduct(title: string, price: number) {
        return await this.request.post('/products/add', {
            data: {
                title,
                price
            }
        });
    }

    async updateProductPrice(productId: number, price: number) {
        return await this.request.patch(`/products/${productId}`, {
            data: {
                price
            }
        });
    }

    async deleteProduct(productId: number) {
        return await this.request.delete(`/products/${productId}`);
    }

    async searchProducts(query: string) {
        return await this.request.get('/products/search', {
            params: {
                q: query
            }
        });
    }
}