import axios from "axios";

const api = axios.create({
    baseURL: "https://dummyjson.com",
});

api.interceptors.response.use(
    (response) => {
        return response.data;
    },
    (error) => {
        return Promise.reject(error);
    },
);

export default api;
