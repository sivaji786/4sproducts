import apiClient from './api';

export interface QuotationItem {
    product_id: number;
    product_name?: string;
    quantity: number;
    notes?: string;
    unit_price?: number;
}

export interface Quotation {
    id: number;
    quote_number: string;
    customer_id: number;
    status: 'pending' | 'reviewed' | 'quoted' | 'accepted' | 'rejected' | 'cancelled';
    message?: string;
    admin_response?: string;
    quoted_amount?: number;
    quoted_at?: string;
    created_at: string;
    updated_at: string;
    items?: QuotationItem[];
}

export interface CreateQuotationRequest {
    message?: string;
    items: QuotationItem[];
}

class QuotationService {
    /**
     * Get all quotations for current customer
     */
    async getQuotations(): Promise<Quotation[]> {
        const response = await apiClient.get('/quotations');
        return response.data.data;
    }

    /**
     * Get single quotation by ID
     */
    async getQuotation(id: number): Promise<Quotation> {
        const response = await apiClient.get(`/quotations/${id}`);
        return response.data.data;
    }

    /**
     * Create new quotation request
     */
    async createQuotation(data: CreateQuotationRequest): Promise<Quotation> {
        const response = await apiClient.post('/quotations', data);
        return response.data.data;
    }

    /**
     * Customer responds to quotation (accept/reject)
     */
    async respondToQuotation(id: number, action: 'accept' | 'reject'): Promise<Quotation> {
        const response = await apiClient.put(`/quotations/${id}/respond`, { action });
        return response.data.data;
    }

    async cancelQuotation(id: number): Promise<void> {
        await apiClient.delete(`/quotations/${id}`);
    }

    /**
     * Admin updates quotation (status, price, message)
     */
    async updateQuotation(id: number, data: Partial<Quotation>): Promise<Quotation> {
        const response = await apiClient.put(`/quotations/${id}`, data);
        return response.data.data;
    }
}

export default new QuotationService();
