import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const api = axios.create({
    baseURL: API_URL,
});

export const uploadProtocol = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/protocols/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const searchProtocol = async (query) => {
    const response = await api.get('/protocols/search', {
        params: { query },
    });
    return response.data;
};

export const analyzeTranscript = async (transcript) => {
    const response = await api.post('/assistant/analyze', { transcript });
    return response.data;
};

export const generateReport = async (transcript) => {
    const response = await api.post('/reports/generate', { transcript });
    return response.data;
};
