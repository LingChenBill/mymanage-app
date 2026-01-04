import { useMutation } from "@tanstack/react-query";
import { login } from "../api/authApi";
import { useDispatch } from "react-redux";
import { setCredentials } from "../features/auth/authSlice";

export const useLoginMutation = () => {
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      dispatch(setCredentials(data));
    },
  });
};
