import axios from "axios";
import React, { useRef } from "react";

const ForgetPass = ({ setforgetpassword }) => {
  const emailRef = useRef({});
  const forgetpasswordFn = async (e) => {
    e.preventDefault();
    let email = emailRef.current.value;
    let res = await axios.post(
      "http://localhost:3000/api/auth/forget-password",
      { email },
    );
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-xl rounded-3xl p-6 w-full max-w-md">
        {/* TITLE */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Reset Password 🔐
        </h1>

        {/* FORM */}
        <form onSubmit={forgetpasswordFn} className="flex flex-col gap-4">
          <input
            ref={emailRef}
            onChange={(e) => (emailRef.current.email = e)}
            type="email"
            placeholder="Enter email"
            className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button className="bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-semibold transition-all">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgetPass;
