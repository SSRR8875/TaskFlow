import axios from "axios";

const API = "http://localhost:5000/api/tasks";

const config = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const getTasks = async () => {
  return await axios.get(API, config());
};

export const createTask = async (task) => {
  return await axios.post(API, task, config());
};

export const updateTask = async (id, task) => {
  return await axios.put(`${API}/${id}`, task, config());
};

export const deleteTask = async (id) => {
  return await axios.delete(`${API}/${id}`, config());
};