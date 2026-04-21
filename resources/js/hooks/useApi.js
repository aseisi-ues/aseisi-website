import { useState, useCallback } from 'react';
import api from '../api/client';

export function useApi(endpoint) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetch = useCallback(async (params = {}) => {
        setLoading(true);
        setError(null);
        try {
            const res = await api.get(endpoint, params);
            const data = res.data.data || res.data;
            setItems(Array.isArray(data) ? data : []);
            return data;
        } catch (err) {
            setError(err.response?.data?.message || 'Error loading data');
        } finally {
            setLoading(false);
        }
    }, [endpoint]);

    const create = useCallback(async (data) => {
        const res = await api.post(endpoint, data);
        await fetch();
        return res.data;
    }, [endpoint, fetch]);

    const update = useCallback(async (id, data) => {
        const res = await api.put(`${endpoint}/${id}`, data);
        await fetch();
        return res.data;
    }, [endpoint, fetch]);

    const remove = useCallback(async (id) => {
        await api.delete(`${endpoint}/${id}`);
        await fetch();
    }, [endpoint, fetch]);

    const upload = useCallback(async (formData, id = null) => {
        const url = id ? `${endpoint}/${id}` : endpoint;
        const res = await api.upload(url, formData);
        await fetch();
        return res.data;
    }, [endpoint, fetch]);

    return { items, loading, error, fetch, create, update, remove, upload };
}
