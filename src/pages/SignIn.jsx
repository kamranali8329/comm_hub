import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useSigninMutation } from "../redux/queries/user/authApi";
import { setCredentials } from "../redux/reduxSlices/authSlice";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .required("Password is required")
    .min(8, "Must be at least 8 characters")
    .matches(/[A-Z]/, "Must contain at least one uppercase letter")
    .matches(/[!@#$%^&*(),.?\":{}|<>]/, "Must contain at least one special character"),
});

export default function SignIn() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [signin, { isLoading, error }] = useSigninMutation();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const res = await signin(values).unwrap();
      dispatch(setCredentials(res));

      if (values.remember) {
        localStorage.setItem("token", res.token);
        localStorage.setItem("user", JSON.stringify(res.user));
      }

      navigate("/homepage");
    } catch (err) {
      console.error("Login failed:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen">

      <div className="hidden lg:flex w-1/2 items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600">
        <img
          src="/images/sigin.jpg"
          alt="Sign In Illustration"
          className="w-full h-screen object-cover"
        />
      </div>


      <div className="flex w-full lg:w-1/2 items-center justify-center bg-gray-50 px-6">
        <div className="w-80 text-left">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Sign In</h2>
          <p className="text-gray-500 mb-6">Sign in to continue.</p>

          <Formik
            initialValues={{ email: "", password: "", remember: false }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="flex flex-col gap-4 items-center">

                <div className="w-80">
                  <Field
                    name="email"
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                  />

                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-sm text-left"
                  />
                </div>


                <div className="relative w-80">
                  <Field
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600"
                  >
                    {showPassword ? <IoEyeOffOutline /> : <IoEyeOutline />}
                  </span>
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-red-500 text-sm text-left"
                  />
                </div>

                <div className=" items-center text-sm text-gray-600 w-80">
                  <label className="flex items-center gap-2">
                    <Field type="checkbox" name="remember" /> Remember Me
                  </label>
                </div>
                <div className="flex justify-between items-center mt-4 gap-20">
                  <button
                    type="submit"
                    disabled={isLoading || isSubmitting}
                    className="px-6 py-2 bg-[#d14141] text-white rounded-lg hover:bg-[#c93e3e] transition disabled:bg-gray-400"
                  >
                    {isLoading ? (
                      <span className="flex justify-center items-center gap-2">
                        <svg
                          className="animate-spin h-5 w-5 text-white"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="white"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="white"
                            d="M4 12a8 8 0 018-8v8H4z"
                          ></path>
                        </svg>
                        Signing in...
                      </span>
                    ) : (
                      "Log In"
                    )}
                  </button>

                  <a
                    href="/forgot-password"
                    className="text-[#d14141] hover:underline ml-4"
                  >
                    Forgot Password?
                  </a>
                </div>

              </Form>
            )}
          </Formik>


          {error && (
            <p className="text-red-500 mt-4 text-center">
              {error?.data?.message || "Login failed"}
            </p>
          )}

          <p className="text-sm text-gray-500 mt-4">
            Don’t have an account?{" "}
            <a href="/signup" className="text-gray-900 underline hover:text-gray-1200">
              Sign Up
            </a>

          </p>
        </div>
      </div>
    </div>
  );
}
