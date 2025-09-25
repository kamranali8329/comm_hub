
import { api } from "../../api"; // api connection

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    signup: builder.mutation({
      query: (userData) => ({
        url: "/auth/signup",  //signup page data
        method: "POST",
        body: userData,
      }),
    }),
    signin: builder.mutation({
      query: (credentials) => ({
        url: "/auth/signin",   //signin page data
        method: "POST",
        body: credentials,
      }),
    }),
    forgotPassword: builder.mutation({
      query: (email) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: { email },
      }),
    }),
    resetPassword: builder.mutation({
      query: ({ otp, newPassword }) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: { otp, newPassword },
      }),
    }),
  }),
  overrideExisting: false, // multiple end point
});

// represent by authapi
export const {
  useSignupMutation,
  useSigninMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;
