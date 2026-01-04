import { useForm } from "react-hook-form";
import { useLoginMutation } from "../hooks/useAuthMutation";
import { css } from "@emotion/react";

type FormData = {
  email: string;
  password: string;
};

const formStyle = css`
  max-width: 400px;
  margin: 2rem auto;
  padding: 2rem;
  border: 1px solid #ccc;
  border-radius: 8px;
`;

const inputStyle = css`
  width: 100%;
  padding: 0.5rem;
  margin: 0.5rem 0;
  border: 1px solid #ddd;
  border-radius: 4px;
`;

const buttonStyle = css`
  width: 100%;
  padding: 0.75rem;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  &:disabled {
    opacity: 0.6;
  }
`;

export const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();
  const { mutate, isPending } = useLoginMutation();

  const onSubmit = (data: FormData) => {
    mutate(data);
  };

  return (
    <form css={formStyle} onSubmit={handleSubmit(onSubmit)}>
      <h2>Login</h2>
      <input
        css={inputStyle}
        {...register("email", { required: "Email is required" })}
        placeholder="Email"
        type="email"
      />
      {errors.email && <p>{errors.email.message}</p>}

      <input
        css={inputStyle}
        {...register("password", { required: "Password is required" })}
        placeholder="Password"
        type="password"
      />
      {errors.password && <p>{errors.password.message}</p>}

      <button css={buttonStyle} type="submit" disabled={isPending}>
        {isPending ? "Logging in..." : "Login"}
      </button>
    </form>
  );
};
