import axios from "axios";

const protocol = "https://";
const API_URL = `${protocol}pcfiber-broker.s2s.ph`;


const API = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export {API}