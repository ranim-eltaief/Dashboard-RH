import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // adapte l'URL à ton backend
});

// Ajoute le token JWT si tu veux sécuriser les requêtes (exemple)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // ou autre stockage
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;