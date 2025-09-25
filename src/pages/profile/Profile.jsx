// src/pages/Profile.jsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout, updateProfile } from "../../redux/reduxSlices/authSlice";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(user || {});

  if (!user) {
    navigate("/signin");
    return null;
  }

  // ✅ Avatar Upload Fix (FileReader)
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // ✅ Save Profile
  const handleSave = () => {
    dispatch(updateProfile(formData));
    setIsEditing(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/signin");
  };


const handleCheckMail = async () => {
  try {
    const email = user?.email || JSON.parse(localStorage.getItem("user"))?.email;

    if (!email) {
      console.error("Email not found");
      return;
    }

    const res = await fetch("http://localhost:5000/api/auth/checkmail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();

    if (res.ok) {
      console.log("✅ Email verified:", data.email);
      
      // Store email in localStorage for reset password page
      localStorage.setItem("resetEmail", email);
      navigate("/reset-password");
    } else {
      console.error("Error:", data.message);
    }
  } catch (error) {
    console.error("❌ Error checking email:", error);
  }
};


  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-2xl p-8">
        {!isEditing ? (
          // ---------------- View Mode ----------------
          <div className="text-center">
            <img
              src={user.avatar || "https://i.pravatar.cc/150?img=5"}
              alt="Profile"
              className="w-32 h-32 rounded-full shadow-md border-4 border-blue-500 mx-auto"
            />
            <h2 className="mt-4 text-2xl font-bold text-gray-800">
              {user.fullName || "No Name"}
            </h2>
            <p className="text-gray-500">@{user.username || "username"}</p>
            <p className="text-gray-600">{user.email || "No email"}</p>
            <p className="text-gray-600">{user.phone || "No phone"}</p>
            <p className="text-gray-600">{user.location || "No location"}</p>
            <p className="text-gray-600">
              {user.website && (
                <a
                  href={user.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 underline"
                >
                  {user.website}
                </a>
              )}
            </p>
            <p className="text-gray-600">{user.bio || "No bio available"}</p>

            {/* ✅ Skills Safe Render */}
            {Array.isArray(user.skills) && user.skills.length > 0 && (
              <div className="mt-4">
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  Skills
                </h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {user.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* ✅ Social Links */}
            <div className="mt-4">
              {user.github && (
                <a
                  href={user.github}
                  target="_blank"
                  rel="noreferrer"
                  className="mr-3 text-gray-700 hover:text-black"
                >
                  GitHub
                </a>
              )}
              {user.linkedin && (
                <a
                  href={user.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="mr-3 text-blue-700 hover:text-blue-900"
                >
                  LinkedIn
                </a>
              )}
              {user.twitter && (
                <a
                  href={user.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-500 hover:text-blue-700"
                >
                  Twitter
                </a>
              )}
            </div>

            {/* Buttons */}
            <div className="mt-6 flex justify-center gap-4">
              <button
                onClick={() => setIsEditing(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full shadow-md"
              >
                Edit Profile
              </button>

              <button
                onClick={handleCheckMail}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full shadow-md"
              >
                Reset Password
              </button>

              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full shadow-md"
              >
                Logout
              </button>
            </div>
          </div>
        ) : (
          // ---------------- Edit Mode ----------------
          <div>
            <h2 className="text-2xl font-bold mb-6 text-center">
              Edit Profile
            </h2>

            {/* Avatar Upload */}
            <div className="flex flex-col items-center mb-6">
              <img
                src={formData.avatar || "https://i.pravatar.cc/150?img=5"}
                alt="Profile Preview"
                className="w-32 h-32 rounded-full shadow-md border-4 border-blue-500"
              />
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="mt-3"
              />
            </div>

            {/* Form */}
            <div className="grid gap-4">
              <Input
                label="Full Name"
                value={formData.fullName || ""}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
              />
              <Input
                label="Username"
                value={formData.username || ""}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
              />
              <Input
                label="Email"
                value={formData.email || ""}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
              <Input
                label="Phone"
                value={formData.phone || ""}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
              <Input
                label="Location"
                value={formData.location || ""}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
              />
              <Input
                label="Website"
                value={formData.website || ""}
                onChange={(e) =>
                  setFormData({ ...formData, website: e.target.value })
                }
              />
              <Input
                label="Bio"
                value={formData.bio || ""}
                onChange={(e) =>
                  setFormData({ ...formData, bio: e.target.value })
                }
              />
              {/* ✅ Skills handled as comma separated string */}
              <Input
                label="Skills (comma separated)"
                value={
                  Array.isArray(formData.skills)
                    ? formData.skills.join(", ")
                    : ""
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    skills: e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter((s) => s),
                  })
                }
              />

              {/* ✅ Social Links */}
              <Input
                label="GitHub"
                value={formData.github || ""}
                onChange={(e) =>
                  setFormData({ ...formData, github: e.target.value })
                }
              />
              <Input
                label="LinkedIn"
                value={formData.linkedin || ""}
                onChange={(e) =>
                  setFormData({ ...formData, linkedin: e.target.value })
                }
              />
              <Input
                label="Twitter"
                value={formData.twitter || ""}
                onChange={(e) =>
                  setFormData({ ...formData, twitter: e.target.value })
                }
              />
            </div>

            {/* Save / Cancel */}
            <div className="mt-6 flex justify-center gap-4">
              <button
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full shadow-md"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-full shadow-md"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ✅ Reusable Input Component
function Input({ label, value, onChange }) {
  return (
    <div>
      <label className="block text-gray-700 font-semibold mb-1">{label}</label>
      <input
        type="text"
        value={value}
        onChange={onChange}
        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  );
}
