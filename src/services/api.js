import axios from "axios";

const api = axios.create({
  baseURL: "https://minecraft-ids.grahamedgecombe.com/",
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;