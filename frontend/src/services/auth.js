import api from "./api";

export const loginUser = async (email, password) => {
  const res = await api.post("/auth/login", {
    email,
    password,
  });

  return res.data;
};

export const registerUser = async (user) => {
  const res = await api.post("/auth/register", user);

  return res.data;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export const saveLogin = (data) => {
  localStorage.setItem("token", data.access_token || data.token);

  localStorage.setItem(
    "user",
    JSON.stringify(data.user)
  );
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const isLoggedIn = () => {
  return !!localStorage.getItem("token");
};

export const getUser = () => {
  return JSON.parse(
    localStorage.getItem("user")
  );
};