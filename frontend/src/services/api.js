// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://127.0.0.1:5000",
// });

// // Attach the JWT (if present) to every outgoing request.
// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// // If the token is invalid/expired, the backend returns 401/422.
// // Clear it and let the app redirect to /login.
// API.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response && [401, 422].includes(error.response.status)) {
//       localStorage.removeItem("token");
//       localStorage.removeItem("user");
//     }
//     return Promise.reject(error);
//   }
// );

// // ── Auth helpers ──────────────────────────────────────────────

// export const signup = async (name, email, password) => {
//   const res = await API.post("/signup", { name, email, password });
//   localStorage.setItem("token", res.data.token);
//   localStorage.setItem("user", JSON.stringify(res.data.user));
//   return res.data;
// };

// export const login = async (email, password) => {
//   const res = await API.post("/login", { email, password });
//   localStorage.setItem("token", res.data.token);
//   localStorage.setItem("user", JSON.stringify(res.data.user));
//   return res.data;
// };

// export const logout = () => {
//   localStorage.removeItem("token");
//   localStorage.removeItem("user");
// };

// export const getCurrentUser = () => {
//   try {
//     return JSON.parse(localStorage.getItem("user") || "null");
//   } catch {
//     return null;
//   }
// };

// export const isLoggedIn = () => !!localStorage.getItem("token");

// // ── Prediction helpers ────────────────────────────────────────

// export const predict = async (features) => {
//   const res = await API.post("/predict", { features });
//   return res.data;
// };

// export const fetchHistory = async () => {
//   const res = await API.get("/history");
//   return res.data;
// };

// export const deleteHistoryItem = async (id) => {
//   const res = await API.delete(`/history/${id}`);
//   return res.data;
// };

// export const deleteAllHistory = async () => {
//   const res = await API.delete("/history");
//   return res.data;
// };

// // ── Admin helpers (require an account with role === "admin") ──

// export const adminFetchAllPredictions = async () => {
//   const res = await API.get("/admin/predictions");
//   return res.data;
// };

// export const adminDeletePrediction = async (id) => {
//   const res = await API.delete(`/admin/predictions/${id}`);
//   return res.data;
// };

// export const adminFetchAllUsers = async () => {
//   const res = await API.get("/admin/users");
//   return res.data;
// };

// export default API;

import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000",
});

// Attach the JWT (if present) to every outgoing request.
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the token is invalid/expired, the backend returns 401/422.
// Clear it and let the app redirect to /login.
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && [401, 422].includes(error.response.status)) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
    return Promise.reject(error);
  }
);

// ── Auth helpers ──────────────────────────────────────────────

export const signup = async (name, email, password) => {
  const res = await API.post("/signup", { name, email, password });
  localStorage.setItem("token", res.data.token);
  localStorage.setItem("user", JSON.stringify(res.data.user));
  return res.data;
};

export const login = async (email, password) => {
  const res = await API.post("/login", { email, password });
  localStorage.setItem("token", res.data.token);
  localStorage.setItem("user", JSON.stringify(res.data.user));
  return res.data;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
};

export const isLoggedIn = () => !!localStorage.getItem("token");

// ── Prediction helpers ────────────────────────────────────────

export const predict = async (features) => {
  const res = await API.post("/predict", { features });
  return res.data;
};

export const fetchHistory = async () => {
  const res = await API.get("/history");
  return res.data;
};

export const deleteHistoryItem = async (id) => {
  const res = await API.delete(`/history/${id}`);
  return res.data;
};

export const deleteAllHistory = async () => {
  const res = await API.delete("/history");
  return res.data;
};

// ── Admin helpers (require an account with role === "admin") ──

export const adminFetchAllPredictions = async () => {
  const res = await API.get("/admin/predictions");
  return res.data;
};

export const adminDeletePrediction = async (id) => {
  const res = await API.delete(`/admin/predictions/${id}`);
  return res.data;
};

export const adminFetchAllUsers = async () => {
  const res = await API.get("/admin/users");
  return res.data;
};

export const adminDeleteUser = async (id) => {
  const res = await API.delete(`/admin/users/${id}`);
  return res.data;
};

export default API;