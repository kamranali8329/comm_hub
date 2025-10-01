import React from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";

export default function ForgotPassword() {
  const [loading, setLoading] = React.useState(false);
  const navigate = useNavigate();

  // ✅ Formik setup with Yup validation
  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("❌ Please enter a valid email")
        .matches(/^[a-zA-Z0-9._%+-]+@gmail\.com$/, "⚠️ Only Gmail addresses are allowed")
        .required("⚠️ Please enter your email"),
    }),
    onSubmit: async (values) => {
      try {
        setLoading(true);

        const res = await fetch("http://localhost:5000/api/auth/forgot-password", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: values.email }),
        });

        const data = await res.json();

        if (!res.ok) {
          alert(data.message || "❌ Email not found in database");
          return;
        }

        localStorage.setItem("resetEmail", values.email);

        if (data.otp) {
          console.log("📩 OTP Response:", data);
          navigate(`/reset-password?otp=${data.otp}`);
        } else {
          alert("✅ OTP sent to your email. Please check inbox.");
          navigate("/reset-password");
        }
      } catch (error) {
        console.error("Fetch error:", error);
        if (error.name === "TypeError" && error.message.includes("fetch")) {
          alert("❌ Cannot connect to server. Please check if backend is running on port 5000");
        } else {
          alert("⚠️ Error: " + error.message);
        }
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div style={{ maxWidth: "400px", margin: "200px auto" }}>
      <h2>Forgot Password</h2>
      <form
        onSubmit={formik.handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "12px" }}
      >
        <input
          type="email"
          name="email"
          placeholder="Enter your Gmail address"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          style={{
            padding: "12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />
        {/* ✅ Validation error show karega */}
        {formik.touched.email && formik.errors.email && (
          <div style={{ color: "red", fontSize: "14px" }}>
            {formik.errors.email}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "12px",
            borderRadius: "6px",
            background: "#4CAF50",
            color: "#fff",
          }}
        >
          {loading ? "Sending..." : "Send OTP"}
        </button>
      </form>
    </div>
  );
}
