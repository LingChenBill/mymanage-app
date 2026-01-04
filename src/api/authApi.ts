import axios from "axios";

const authApi = axios.create({
  baseURL: "https://api.example.com",
});

export const login = async (credentials: {
  email: string;
  password: string;
}) => {
  const res = await authApi.post("/auth/login", credentials);
  return res.data;
};
