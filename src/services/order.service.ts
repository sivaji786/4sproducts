import api from './api';

export interface OrderItem {
    product_id: string;
    quantity: number;
    unit_price: number;
}

export interface OrderRequest {
    user_id?: string;
    total_amount: number;
    shipping_address: string;
    customer_name: string;
    customer_email: string;
    customer_phone?: string;
    items: OrderItem[];
}

export interface OrderResponse {
    id: string;
    user_id: string;
    total_amount: number;
    status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
    shipping_address: string;
    customer_name: string;
    customer_email: string;
    customer_phone: string;
    created_at: string;
    items?: any[];
}

const orderService = {
    placeOrder: async (orderData: OrderRequest) => {
        const response = await api.post('/orders', orderData);
        return response.data;
    },

    getOrder: async (id: string): Promise<OrderResponse> => {
        const response = await api.get(`/orders/${id}`);
        return response.data;
    },

    getUserOrders: async (userId: string): Promise<OrderResponse[]> => {
        const response = await api.get(`/orders/user/${userId}`);
        return response.data;
    },

    getAllOrders: async (): Promise<OrderResponse[]> => {
        const response = await api.get('/orders');
        return response.data;
    },

    updateOrderStatus: async (id: string, status: string) => {
        const response = await api.put(`/orders/${id}/status`, { status });
        return response.data;
    }
};

export default orderService;
