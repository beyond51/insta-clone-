import axios from "axios";
import React, { useRef } from "react";
import { useNavigate } from "react-router";

const Login = ({ settoggle, setforgetpassword }) => {
  const loginRef = useRef({});
  const navigate = useNavigate();

  const handlesubmit = async (e) => {
    try {
      e.preventDefault();

      let data = {};

      // CHECK EMAIL OR USERNAME
      if (loginRef.current.identifier.value.includes("@")) {
        data = {
          email: loginRef.current.identifier.value,
          password: loginRef.current.password.value,
        };
      } else {
        data = {
          username: loginRef.current.identifier.value,
          password: loginRef.current.password.value,
        };
      }

      await axios.post("http://localhost:3000/api/auth/login", data, {
        withCredentials: true,
      });

      navigate("/main/profile");
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-lg p-6">
        {/* TITLE */}
        <h1 className="text-3xl font-bold text-center mb-6">Welcome Back 👋</h1>

        {/* FORM */}
        <form onSubmit={handlesubmit} className="flex flex-col gap-4">
          <input
            ref={(e) => (loginRef.current.identifier = e)}
            className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-green-400"
            type="text"
            placeholder="Enter email or username"
            required
          />

          <input
            ref={(e) => (loginRef.current.password = e)}
            className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-green-400"
            type="password"
            placeholder="Enter password"
            required
          />
          <p
            onClick={() => setforgetpassword((prev) => !prev)}
            className="text-sm capitalize ml-1 cursor-pointer"
          >
            forget password
          </p>

          <button className="bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-medium transition-all">
            Login
          </button>
        </form>

        {/* TOGGLE BUTTON */}
        <p className="text-center text-sm text-gray-500 mt-5">
          Don't have an account?
          <button
            onClick={() => settoggle((prev) => !prev)}
            className="text-green-500 font-semibold ml-1 hover:underline"
          >
            Register
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
