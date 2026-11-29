import api from "../api/axios";

export const signupUser = async (userData) => {
  const response = await api.post("/auth/signup", userData);
  return response.data;
};

export const loginUser = async (data) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

export const authenticateWithGoogle = async (credential) => {
  if (!credential) {
    throw new Error("Google did not return an authentication credential");
  }

  const response = await api.post("/auth/google", { credential });
  const { token, user } = response.data;
  if (!token || !user) {
    throw new Error("The server returned an invalid Google sign-in response");
  }

  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
  return response.data;
};