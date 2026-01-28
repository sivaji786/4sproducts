import apiClient from './api';

export interface CustomerClient {
    id: number;
    customer_id: number;
    name: string;
    company_name?: string;
    mobile: string;
    address?: string;
    created_at: string;
    updated_at: string;
}

export interface CreateClientData {
    name: string;
    companyName?: string;
    mobile: string;
    address?: string;
}

export interface UpdateClientData {
    name?: string;
    companyName?: string;
    mobile?: string;
    address?: string;
}

interface ClientListResponse {
    success: boolean;
    data: CustomerClient[];
}

class CustomerClientService {
    /**
     * Get all clients
     */
    async getClients(params?: { search?: string; sort?: string; order?: 'asc' | 'desc' }): Promise<CustomerClient[]> {
        const queryParams = new URLSearchParams();
        if (params?.search) queryParams.append('search', params.search);
        if (params?.sort) queryParams.append('sort', params.sort);
        if (params?.order) queryParams.append('order', params.order);

        const response = await apiClient.get<ClientListResponse>(`/customer/clients?${queryParams.toString()}`);
        return response.data.data;
    }

    /**
     * Create client
     */
    async createClient(data: CreateClientData): Promise<CustomerClient> {
        const response = await apiClient.post('/customer/clients', data);
        return response.data.data;
    }

    /**
     * Update client
     */
    async updateClient(id: number, data: UpdateClientData): Promise<CustomerClient> {
        const response = await apiClient.put(`/customer/clients/${id}`, data);
        return response.data.data;
    }

    /**
     * Delete client
     */
    async deleteClient(id: number): Promise<void> {
        await apiClient.delete(`/customer/clients/${id}`);
    }
}

export default new CustomerClientService();
