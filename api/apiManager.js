import axios from "axios";

const BASE_URL = "https://chatapp-backend-xlmg.onrender.com/api";

const apiManager = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export default apiManager;