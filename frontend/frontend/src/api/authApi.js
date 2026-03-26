import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

export const login = async (username, password) => {
  return axios.post(`${API_URL}/login`, {
    username: username,
    password: password
  });
};

export const signup = async (username, email, password) => {
  return axios.post(`${API_URL}/register`, {
    username: username,
    email: email,
    password: password
  });
};