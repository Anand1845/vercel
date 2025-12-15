import axios from "axios";
const url = "https://15a8-2401-4900-acad-a370-c97d-6c9b-9842-5936.ngrok-free.app/app/";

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
