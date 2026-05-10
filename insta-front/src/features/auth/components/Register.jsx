import React, { useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

const Register = ({ settoggle }) => {
  const userRef = useRef({});
  const navigate = useNavigate();

  const handlesubmit = async (e) => {
    try {
      e.preventDefault();

      const name = userRef.current.name.value;
      const email = userRef.current.email.value;
      const password = userRef.current.password.value;
      const confirmPassword = userRef.current.confirmpassword.value;
      const username = userRef.current.username.value;
      const mobile = userRef.current.mobile.value;

      // PASSWORD CHECK
      if (password !== confirmPassword) {
        return alert("Passwords do not match");
      }

      const data = {
        name,
        email,
        password,
        username,
        mobile,
      };

      await axios.post("http://localhost:3000/api/auth/register", data, {
        withCredentials: true,
      });

      navigate("/main/profile");
    } catch (error) {
      console.log(error);
      alert(error?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-lg p-6">
        {/* TITLE */}
        <h1 className="text-3xl font-bold text-center mb-6">
          Create Account 🚀
        </h1>

        {/* FORM */}
        <form onSubmit={handlesubmit} className="flex flex-col gap-4">
          <input
            ref={(e) => (userRef.current.name = e)}
            className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            type="text"
            placeholder="Enter name"
            required
          />

          <input
            ref={(e) => (userRef.current.username = e)}
            className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            type="text"
            placeholder="Enter username"
            required
          />

          <input
            ref={(e) => (userRef.current.email = e)}
            className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            type="email"
            placeholder="Enter email"
            required
          />

          <input
            ref={(e) => (userRef.current.mobile = e)}
            className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            type="text"
            placeholder="Enter mobile"
            required
          />

          <input
            ref={(e) => (userRef.current.password = e)}
            className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            type="password"
            placeholder="Enter password"
            required
          />

          <input
            ref={(e) => (userRef.current.confirmpassword = e)}
            className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            type="password"
            placeholder="Confirm password"
            required
          />

          <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-medium transition-all">
            Register
          </button>
        </form>

        {/* TOGGLE BUTTON */}
        <p className="text-center text-sm text-gray-500 mt-5">
          Already have an account?
          <button
            onClick={() => settoggle((prev) => !prev)}
            className="text-blue-500 font-semibold ml-1 hover:underline"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;
