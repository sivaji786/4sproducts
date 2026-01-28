import apiClient from './api';

interface TermsContent {
    lastUpdated: string;
    introduction: string;
    sections: any[];
    acceptanceStatement: string;
    closingNote: string;
}

interface TermsResponse {
    id: string;
    slug: string;
    name: string;
    content: TermsContent;
    created_at: string;
    updated_at: string;
}

class TermsService {
    async getTerms() {
        return apiClient.get<{ success: boolean; data: TermsResponse }>('/terms');
    }

    async updateTerms(content: TermsContent) {
        return apiClient.put('/terms', { content });
    }
}

export default new TermsService();
