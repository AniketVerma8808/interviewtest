import axios from "axios";

const api = axios.create({
  baseURL: "http:localhost:4000/api",
});
// api.interceptors.request.use((co))
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.heders.Authorixation = `Bearer${token}`;
  }
  return config;
});

export default api;
