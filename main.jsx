import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { AuthProvider } from "./components/Utils/AuthContext.jsx";
import "./components/Theme/theme.css";
import axios from "axios";


axios.defaults.baseURL = "https://api.sraf.in/public/api";  

axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    const sessionId = localStorage.getItem("session_id");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (sessionId) {
      config.headers["x-session-id"] = sessionId;
    }

    return config;
  },
  (error) => Promise.reject(error)
);


axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <App />
  </AuthProvider>
);
