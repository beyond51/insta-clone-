import React, { useState } from "react";
import Register from "../features/auth/components/Register";
import Login from "../features/auth/components/Login";
import ForgetPass from "../features/auth/components/ForgetPass";

const Authlayout = () => {
  const [forgetpassword, setforgetpassword] = useState(false);
  const [toggle, settoggle] = useState(true);

  return (
    <>
      {forgetpassword ? (
        <ForgetPass setforgetpassword={setforgetpassword} />
      ) : toggle ? (
        <Login setforgetpassword={setforgetpassword} settoggle={settoggle} />
      ) : (
        <Register settoggle={settoggle} />
      )}
    </>
  );
};

export default Authlayout;
