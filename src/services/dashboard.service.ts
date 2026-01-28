import apiClient from './api';

interface DashboardStats {
    totalProducts: number;
    totalRevenue: string;
    revenueChange: string;
    totalOrders: number;
    ordersChange: string;
    totalCustomers: number;
    customersChange: string;
}

interface RecentActivity {
    id: string;
    action: string;
    product?: string;
    time: string;
    user?: string;
}

interface RecentOrder {
    id: string;
    customer: string;
    product: string;
    amount: string;
    status: string;
    date: string;
}

class DashboardService {
    async getStats() {
        return apiClient.get<{ success: boolean; data: DashboardStats }>('/admin/stats');
    }

    async getRecentActivity() {
        return apiClient.get<{ success: boolean; data: RecentActivity[] }>('/admin/recent-activity');
    }

    async getRecentOrders() {
        return apiClient.get<{ success: boolean; data: RecentOrder[] }>('/admin/recent-orders');
    }
}

export default new DashboardService();
