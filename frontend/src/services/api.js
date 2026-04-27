import axios from "axios";

const API = axios.create({ baseURL: "/api" });

export const getEmployees = (search = "") =>
  API.get(`/employees${search ? `?search=${encodeURIComponent(search)}` : ""}`);

export const createEmployee = (data) => API.post("/employees", data);

export const updateEmployee = (id, data) => API.put(`/employees/${id}`, data);

export const deleteEmployee = (id) => API.delete(`/employees/${id}`);
