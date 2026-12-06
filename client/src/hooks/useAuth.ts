import { useMutation } from "@tanstack/react-query";
import type { FormDataType as RegisterFormData } from "../pages/SignUp";
import type { FormDataType as LoginFormData } from "../pages/SignIn";
import { loginUser, registerUser } from "../api/auth";
import { useAuthContext } from "../contexts/authContext";

export const useSignUp = () => {
  const { login } = useAuthContext();
  return useMutation({
    mutationFn: (data: RegisterFormData) => registerUser(data),
    onSuccess: (response) => {
      login(response.data.user, response.data.token);
    },
    onError: (error: Error) => {
      console.error(error.message);
    },
  });
};
export const useSignIn = () => {
  const { login } = useAuthContext();
  return useMutation({
    mutationFn: (data: LoginFormData) => loginUser(data),
    onSuccess: (response) => {
      console.log(response.data);
      login(response.data.user, response.data.token);
    },
    onError: (error: Error) => {
      console.log(error.message);
    },
  });
};
