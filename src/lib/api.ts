import axios from "axios";
const url = "https://09fe-103-200-214-122.ngrok-free.app/app/";

export const api = axios.create({
  baseURL: url,
  headers: {
    "Content-Type": "application/json",
  },
});

export const apihead = axios.create({
  baseURL: url,
});

export const apiform = axios.create({
  baseURL: url,
  headers: {
    "Content-Type": "multipart/form-data",
  },
});
