import api from "./axios";

export const signupUser = (
  userData
) => {
  return api.post(
    "/auth/signup",
    userData
  );
};

export const loginUser = (
  userData
) => {
  return api.post(
    "/auth/login",
    userData
  );
};