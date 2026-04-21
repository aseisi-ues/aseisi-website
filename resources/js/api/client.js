import axios from 'axios';

const client = axios.create({
    baseURL: '/api',
    headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
});

// Request interceptor: attach Bearer token
client.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
});

// Response interceptor: handle 401
client.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

const api = {
    get: (url, params = {}) => client.get(url, { params }),
    post: (url, data) => client.post(url, data),
    put: (url, data) => client.put(url, data),
    delete: (url) => client.delete(url),
    upload: (url, formData) =>
        client.post(url, formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
};

export default api;
