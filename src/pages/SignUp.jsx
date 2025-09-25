import React, { useState } from "react";
import { useSignupMutation } from "../redux/queries/user/authApi";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5"; 
const validationSchema = Yup.object({
  name: Yup.string()
    .min(3, "Name must be at least 3 characters")
    .required("Name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Must contain at least one uppercase letter")
    .matches(
      /[!@#$%^&*(),.?":{}|<>]/,
      "Must contain at least one special character"
    ),
});

export default function SignUp() {
  const [signup, { error, isLoading }] = useSignupMutation();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      await signup(values).unwrap();
      resetForm();
    } catch (err) {
      console.error("Signup failed:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen">

      <div className="hidden lg:flex w-1/2 items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600">
        <img
          src="/images/sigin.jpg"
          alt="Sign Up Illustration"
          className="w-full h-screen object-cover"
        />
      </div>

     
     <div className="flex w-full lg:w-1/2 items-center justify-center bg-gray-50 px-6">
  <div className="w-full max-w-md flex flex-col items-center">
    
   
    <div className="w-80 text-left">
      <h2 className="text-4xl font-bold text-gray-800 mb-2">Sign Up</h2>
      <p className="text-gray-600 mb-6">Create account & get started 🚀</p>
    </div>

    <Formik
      initialValues={{ name: "", email: "", password: "" }}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className="flex flex-col gap-5 items-center">
          <div className="w-80">
            <Field
              name="name"
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-blue-500"
            />
            <ErrorMessage
              name="name"
              component="div"
              className="text-red-500 text-sm text-left"
            />
          </div>

          <div className="w-80">
            <Field
              name="email"
              type="email"
              placeholder="Email Address"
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

          <button
            type="submit"
            disabled={isSubmitting || isLoading}
            className="w-80 py-2 mt-2 bg-[#d14141] text-white rounded-lg hover:bg-[#c93e3e] transition disabled:bg-gray-400"
          >
            {isSubmitting || isLoading ? (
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
                Signing up...
              </span>
            ) : (
              "Sign Up"
            )}
          </button>
        </Form>
      )}
    </Formik>

    {error && (
      <p className="text-red-500 text-center mt-4">
        {error?.data?.message || "Signup failed"}
      </p>
    )}

    <p className="text-sm text-gray-500 mt-6">
      Already have an account?{" "}
      <a href="/signin" className="text-blue-600 hover:underline">
        Sign In
      </a>
    </p>
  </div>
</div>

    </div>
  );
}
