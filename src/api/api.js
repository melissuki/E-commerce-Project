import axios from 'axios';

const API_URL = 'https://workintech-fe-ecommerce.onrender.com';

const api = axios.create(
    {
        baseURL: API_URL,
    }
);

export default api;