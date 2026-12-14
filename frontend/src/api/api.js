
// import axios from "axios";

// const api = axios.create({
//     baseURL: "http://127.0.0.1:8000/api",
//     headers: {
//         "Content-Type": "application/json",
//     },
// });

// // Attach JWT access token automatically when available.
// api.interceptors.request.use((config) => {
//     const token = localStorage.getItem("access_token");

//     if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//     }

//     return config;
// });

// export default api;

import axios from "axios";

const api = axios.create({
    baseURL: (
        import.meta.env.VITE_API_BASE_URL ||
        "http://127.0.0.1:8000/api"
    ).replace(/\/+$/, ""),
    headers: {
        "Content-Type": "application/json",
    },
});

// Attach JWT access token automatically when available.
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("access_token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;
