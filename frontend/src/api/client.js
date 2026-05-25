import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

const clearInvalidSession = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.dispatchEvent(new Event("auth:invalid-token"));

  if (window.location.pathname !== "/login") {
    window.location.assign("/login");
  }
};

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || "Something went wrong";
    const isInvalidToken =
      error.response?.status === 401 &&
      /invalid or expired token|expired token|authentication token|user no longer exists/i.test(message);

    if (isInvalidToken) {
      clearInvalidSession();
    }

    return Promise.reject(new Error(message));
  }
);

export default api;
