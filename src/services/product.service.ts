import apiClient from './api';
import { Product } from '../types/product';

class ProductService {
    /**
     * Helper to map backend snake_case to frontend camelCase
     */
    private _mapToFrontend(data: any): Product {
        if (!data) return data;

        return {
            ...data,
            fullDescription: data.full_description || data.fullDescription,
            reconstitutionRatio: data.reconstitution_ratio || data.reconstitutionRatio,
            allergenAdvice: data.allergen_advice || data.allergenAdvice,
            nutritionalInfo: data.nutritionalInfo ? {
                ...data.nutritionalInfo,
                addedSugar: data.nutritionalInfo.added_sugar || data.nutritionalInfo.addedSugar,
                saturatedFat: data.nutritionalInfo.saturated_fat || data.nutritionalInfo.saturatedFat
            } : data.nutritionalInfo,
            gallery: data.gallery ? data.gallery.map((img: any) => ({
                id: img.id,
                productId: img.product_id,
                imagePath: img.image_path
            })) : []
        };
    }

    /**
     * Get all products
     */
    async getProducts(): Promise<Product[]> {
        const response = await apiClient.get('/products');
        return response.data.data.map((item: any) => this._mapToFrontend(item));
    }

    /**
     * Get single product by ID
     */
    async getProduct(id: string): Promise<Product> {
        const response = await apiClient.get(`/products/${id}`);
        return this._mapToFrontend(response.data.data);
    }

    /**
     * Convert product object to FormData for multi-part upload
     */
    private _toFormData(product: Partial<Product & { newGallery?: File[], removeGalleryIds?: string[] }>): FormData {
        const formData = new FormData();
        Object.keys(product).forEach(key => {
            const value = (product as any)[key];
            if (value === null || value === undefined) return;

            if (key === 'nutritionalInfo' || key === 'directions' || key === 'usp') {
                formData.append(key, JSON.stringify(value));
            } else if (key === 'newGallery' && Array.isArray(value)) {
                value.forEach((file: File) => {
                    formData.append('new_gallery[]', file);
                });
            } else if (key === 'removeGalleryIds' && Array.isArray(value)) {
                formData.append('remove_gallery_ids', JSON.stringify(value));
            } else if (value instanceof File) {
                formData.append(key, value);
            } else if (typeof value !== 'object') {
                formData.append(key, value.toString());
            }
        });
        return formData;
    }

    /**
     * Create new product (Admin only)
     */
    async createProduct(product: Partial<Product>): Promise<Product> {
        const formData = this._toFormData(product);
        const response = await apiClient.post('/products', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return this._mapToFrontend(response.data.data);
    }

    /**
     * Update product (Admin only)
     */
    async updateProduct(id: string, product: Partial<Product>): Promise<Product> {
        const formData = this._toFormData(product);
        // Using POST with _method spoofing if needed, but let's try direct PUT first.
        // Actually, many PHP servers struggle with PUT + FormData.
        // A common CI4/Laravel trick is POST + _method=PUT.
        formData.append('_method', 'PUT');
        const response = await apiClient.post(`/products/${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return this._mapToFrontend(response.data.data);
    }

    /**
     * Delete product (Admin only)
     */
    async deleteProduct(id: string): Promise<void> {
        await apiClient.delete(`/products/${id}`);
    }
}

export default new ProductService();
