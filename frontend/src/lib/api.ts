/**
 * API Client for Antigravity Backend
 * Connects to khushiteachergapevalution.lovable.app
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

export interface ApiResponse<T = any> {
    data?: T;
    error?: string;
    status: number;
    message?: string;
}

export interface User {
    id: number;
    username: string;
    full_name: string;
    role: 'principal' | 'teacher' | 'student';
}

export interface LoginResponse {
    success: boolean;
    message: string;
    user: User;
    token: string;
}

/**
 * Generic API request handler
 */
async function apiRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`;

    const headers: HeadersInit = {
        ...options.headers,
    };

    // Only set Content-Type to json if body is NOT FormData
    if (!(options.body instanceof FormData)) {
        // @ts-ignore
        headers['Content-Type'] = 'application/json';
    }

    try {
        const response = await fetch(url, {
            ...options,
            headers,
        });

        const data = await response.json();

        return {
            data: response.ok ? data : undefined,
            error: response.ok ? undefined : data.detail || 'Request failed',
            status: response.status,
            message: data.message // Extract message if it exists
        };
    } catch (error) {
        console.error('API Request Error:', error);
        return {
            error: error instanceof Error ? error.message : 'Network error',
            status: 0,
        };
    }
}

/**
 * Test backend connection
 */
export async function testConnection(): Promise<ApiResponse> {
    return apiRequest('/');
}

/**
 * Auth API Endpoints
 */
export const authApi = {
    login: (role: string, username?: string) =>
        apiRequest<LoginResponse>('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ role, username }),
        }),
};

/**
 * Principal API Endpoints
 */
export const principalApi = {
    getTeachers: (userId: string) =>
        apiRequest('/principal/teachers', {
            headers: { 'X-User-ID': userId },
        }),

    getOverview: (userId: string) =>
        apiRequest('/principal/overview', {
            headers: { 'X-User-ID': userId },
        }),

    getRankings: (userId: string) =>
        apiRequest('/principal/rankings', {
            headers: { 'X-User-ID': userId },
        }),

    getBiasDetection: (userId: string) =>
        apiRequest('/principal/bias-detection', {
            headers: { 'X-User-ID': userId },
        }),

    getReports: (userId: string) =>
        apiRequest('/principal/reports', {
            headers: { 'X-User-ID': userId },
        }),
};

/**
 * Teacher API Endpoints
 */
export const teacherApi = {
    getOverview: (userId: string) =>
        apiRequest('/teacher/overview', {
            headers: { 'X-User-ID': userId },
        }),

    getPerformance: (userId: string) =>
        apiRequest('/teacher/analytics/performance', {
            headers: { 'X-User-ID': userId },
        }),

    getScorecard: (userId: string) =>
        apiRequest('/teacher/scorecard', {
            headers: { 'X-User-ID': userId },
        }),

    getGapEvaluation: (userId: string) =>
        apiRequest('/teacher/gap-evaluation', {
            headers: { 'X-User-ID': userId },
        }),

    uploadSession: (userId: string, file: File) => {
        const formData = new FormData();
        formData.append('file', file);
        return apiRequest('/teacher/upload', {
            method: 'POST',
            headers: { 'X-User-ID': userId },
            body: formData,
        });
    },

    getTraining: (userId: string) =>
        apiRequest('/teacher/training', {
            headers: { 'X-User-ID': userId },
        }),
};

/**
 * Student API Endpoints
 */
export const studentApi = {
    getOverview: (userId: string) =>
        apiRequest('/student/overview', {
            headers: { 'X-User-ID': userId },
        }),

    getResources: (userId: string) =>
        apiRequest('/student/resources', {
            headers: { 'X-User-ID': userId },
        }),

    submitFeedback: (userId: string, rating: number, feedback: string) =>
        apiRequest('/student/feedback', {
            method: 'POST',
            headers: { 'X-User-ID': userId },
            body: JSON.stringify({ rating, feedback }),
        }),
};

/**
 * Roadmap API Endpoints
 */
export const roadmapApi = {
    getRoadmap: () => apiRequest('/roadmap/'),
};

/**
 * Get API base URL (useful for debugging)
 */
export function getApiUrl(): string {
    return API_BASE_URL;
}

/**
 * Check if backend is reachable
 */
export async function checkBackendHealth(): Promise<boolean> {
    try {
        const response = await testConnection();
        return response.status === 200;
    } catch {
        return false;
    }
}
