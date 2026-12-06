import type { FormDataType as RegisterFormData } from "../pages/SignUp";
import type { FormDataType as LoginFormData } from "../pages/SignIn";
export const registerUser = async (data: RegisterFormData) => {
  const response = await fetch("http://localhost:3005/api/v1/auth/sign-up", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Registration fail");
  }
  return response.json();
};
export const loginUser = async (data: LoginFormData) => {
  const response = await fetch("http://localhost:3005/api/v1/auth/sign-in", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Login fail");
  }
  return response.json();
};
