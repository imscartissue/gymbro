// frontend/src/api.ts
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true, // send cookies (session) to backend
});

// --- CSRF Helper ---
export const getCSRFToken = async () => {
  const res = await api.get("/csrf-token");
  const token = res.data.csrfToken;
  api.defaults.headers.common["X-CSRF-Token"] = token;
  return token;
};

// --- Axios interceptor to auto-add CSRF tokens ---
api.interceptors.request.use(async (config) => {
  const needsCsrf = ["post", "put", "delete"].includes(config.method || "");
  if (needsCsrf && !config.headers["X-CSRF-Token"]) {
    const token = await getCSRFToken();
    config.headers["X-CSRF-Token"] = token;
  }
  return config;
});

// --- Auth helpers ---
export const loginUser = async (username: string, password: string) => {
  const res = await api.post("/auth/login", { username, password });
  return res.data;
};

export const registerUser = async (username: string, password: string) => {
  const res = await api.post("/auth/register", { username, password });
  return res.data;
};

export const logoutUser = async () => {
  const res = await api.post("/auth/logout");
  return res.data;
};

// --- Session check ---
export const checkSession = async () => {
  try {
    const res = await api.get("/auth/me");
    if (res.status === 200 && res.data?.user) {
      return { authenticated: true, user: res.data.user };
    }
    return { authenticated: false };
  } catch {
    return { authenticated: false };
  }
};

export default api;
