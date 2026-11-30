
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
});

export const getExpenses =() => api.get("/expenses");
export const createExpense = (data) => api.post("/expenses", data); 
export const updateExpense = (id, data) => api.put(`/expenses/${id}`, data);
export const deleteExpense = (id) => api.delete(`/expenses/${id}`);  