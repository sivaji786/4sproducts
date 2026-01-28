import apiClient from './api';

export interface LoginResponse {
    success: boolean;
    message: string;
    data: {
        user: {
            id: number;
            email: string;
            first_name: string;
            last_name: string;
            role?: string;
        };
        token: string;
    };
}

export interface RegisterData {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
    customerType?: string;
    street?: string;
    city?: string;
    state?: string;
    pincode?: string;
    country?: string;
}

class AuthService {
    /**
     * Admin login
     */
    async adminLogin(email: string, password: string): Promise<LoginResponse> {
        const response = await apiClient.post<LoginResponse>('/auth/admin/login', {
            email,
            password,
        });

        if (response.data.success && response.data.data.token) {
            this.setToken(response.data.data.token);
            this.setUser(response.data.data.user);
        }

        return response.data;
    }

    /**
     * Customer login
     */
    async customerLogin(email: string, password: string): Promise<LoginResponse> {
        const response = await apiClient.post<LoginResponse>('/auth/customer/login', {
            email,
            password,
        });

        if (response.data.success && response.data.data.token) {
            this.setToken(response.data.data.token);
            this.setUser(response.data.data.user);
        }

        return response.data;
    }

    /**
     * Customer registration
     */
    async customerRegister(data: RegisterData) {
        const response = await apiClient.post('/auth/customer/register', data);
        return response.data;
    }

    /**
     * Logout
     */
    async logout() {
        try {
            await apiClient.post('/auth/logout');
        } finally {
            this.clearAuth();
        }
    }

    /**
     * Get current user
     */
    async getCurrentUser() {
        const response = await apiClient.get('/auth/me');
        return response.data;
    }

    /**
     * Store token in localStorage
     */
    setToken(token: string) {
        localStorage.setItem('auth_token', token);
    }

    /**
     * Get token from localStorage
     */
    getToken(): string | null {
        return localStorage.getItem('auth_token');
    }

    /**
     * Store user data in localStorage
     */
    setUser(user: any) {
        localStorage.setItem('user_data', JSON.stringify(user));
    }

    /**
     * Get user data from localStorage
     */
    getUser() {
        const userData = localStorage.getItem('user_data');
        return userData ? JSON.parse(userData) : null;
    }

    /**
     * Check if user is authenticated
     */
    isAuthenticated(): boolean {
        return !!this.getToken();
    }

    /**
     * Clear authentication data
     */
    clearAuth() {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_data');
    }
}

export default new AuthService();
