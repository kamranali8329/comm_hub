import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const navigate = useNavigate();
  const email = localStorage.getItem("resetEmail");

  // ✅ Yup Validation Schema
  const validationSchema = Yup.object({
    otp: Yup.string()
      .required("OTP is required")
      .length(6, "OTP must be 6 digits"), // aap chaho to length customize kr skte ho
    password: Yup.string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters")
      .matches(/[A-Z]/, "Must contain at least one uppercase letter")
      .matches(/[0-9]/, "Must contain at least one number")
      .matches(/[@$!%*?&]/, "Must contain at least one special character"),
    confirm: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm Password is required"),
  });

  // ✅ Formik
  const formik = useFormik({
    initialValues: {
      otp: "",
      password: "",
      confirm: "",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      if (!email) {
        alert("❌ No email found. Please request OTP again.");
        navigate("/forgot-password");
        return;
      }

      try {
        const res = await fetch("http://localhost:5000/api/auth/reset-password", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            otp: values.otp,
            newPassword: values.password,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          alert(data.message || "❌ Failed to reset password");
          return;
        }

        alert("✅ Password updated successfully. Please login again.");
        localStorage.removeItem("resetEmail");
        navigate("/signin");
      } catch (error) {
        alert("⚠️ Error: " + error.message);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div style={{ maxWidth: "400px", margin: "180px auto" }}>
      <h2>Reset Password</h2>
      <form
        onSubmit={formik.handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "12px" }}
      >
        {/* ✅ OTP */}
        <input
          type="text"
          name="otp"
          placeholder="Enter OTP"
          value={formik.values.otp}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          style={{ padding: "12px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
        {formik.touched.otp && formik.errors.otp && (
          <div style={{ color: "red", fontSize: "14px" }}>{formik.errors.otp}</div>
        )}

        {/* ✅ New Password */}
        <input
          type="password"
          name="password"
          placeholder="New Password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          style={{ padding: "12px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
        {formik.touched.password && formik.errors.password && (
          <div style={{ color: "red", fontSize: "14px" }}>{formik.errors.password}</div>
        )}

        {/* ✅ Confirm Password */}
        <input
          type="password"
          name="confirm"
          placeholder="Confirm Password"
          value={formik.values.confirm}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          style={{ padding: "12px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
        {formik.touched.confirm && formik.errors.confirm && (
          <div style={{ color: "red", fontSize: "14px" }}>{formik.errors.confirm}</div>
        )}

        <button
          type="submit"
          disabled={formik.isSubmitting}
          style={{
            padding: "12px",
            borderRadius: "6px",
            background: "#4CAF50",
            color: "#fff",
          }}
        >
          {formik.isSubmitting ? "Updating..." : "Reset Password"}
        </button>
      </form>
    </div>
  );
}
