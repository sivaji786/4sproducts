import apiClient from './api';

export interface Vendor {
    id: number;
    name: string;
    contact_person: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    gst_number: string;
    category: string;
    status: 'pending' | 'active' | 'inactive';
    rating: number;
    total_orders: number;
    joined_date: string;
    products: string; // JSON string from backend
    payment_terms?: string;
    notes?: string;
    created_at: string;
    updated_at: string;
}

class VendorService {
    async getVendors(): Promise<Vendor[]> {
        const response = await apiClient.get('/vendors');
        return response.data.data;
    }

    async getVendor(id: number): Promise<Vendor> {
        const response = await apiClient.get(`/vendors/${id}`);
        return response.data.data;
    }

    async createVendor(data: any): Promise<Vendor> {
        const response = await apiClient.post('/vendors', data);
        return response.data.data;
    }

    async updateVendor(id: number, data: any): Promise<Vendor> {
        const response = await apiClient.put(`/vendors/${id}`, data);
        return response.data.data;
    }

    async deleteVendor(id: number): Promise<void> {
        await apiClient.delete(`/vendors/${id}`);
    }
}

export default new VendorService();
