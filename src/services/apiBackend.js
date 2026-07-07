import axios from "axios";

// Troque pelo IP do seu computador
const apiBackend = axios.create({
  baseURL: "http://192.168.0.106:3000",
});

export default apiBackend;