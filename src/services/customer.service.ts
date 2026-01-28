import apiClient from './api';

export interface Customer {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    phone?: string;
    customer_type?: string;
    street?: string;
    city?: string;
    state?: string;
    pincode?: string;
    country?: string;
    is_active: boolean;
}

export interface UpdateCustomerData {
    firstName?: string;
    lastName?: string;
    phone?: string;
    customerType?: string;
    street?: string;
    city?: string;
    state?: string;
    pincode?: string;
    country?: string;
    isActive?: boolean;
}

class CustomerService {
    /**
     * Get customer profile
     */
    async getProfile(id: number): Promise<Customer> {
        const response = await apiClient.get(`/customers/${id}`);
        return response.data.data;
    }

    /**
     * Update customer profile
     */
    async updateProfile(id: number, data: UpdateCustomerData): Promise<Customer> {
        const response = await apiClient.put(`/customers/${id}`, data);
        return response.data.data;
    }

    /**
     * Get all customers (Admin only)
     */
    async getCustomers(): Promise<Customer[]> {
        const response = await apiClient.get('/customers');
        return response.data.data;
    }

    /**
     * Delete customer (Admin only)
     */
    async deleteCustomer(id: number): Promise<void> {
        await apiClient.delete(`/customers/${id}`);
    }
}

export default new CustomerService();
