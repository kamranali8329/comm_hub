import { api } from "../api.js";

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    forgotPassword: builder.mutation({
      query: (email) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: { email },
      }),
    }),
  }),
});

export const { useForgotPasswordMutation } = authApi;