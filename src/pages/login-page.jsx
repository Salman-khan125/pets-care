import React from "react";
import Login from "../components/Login";

const LoginPage = ({ setUserData }) => {
  return (
    <div>
      <Login setUserData={setUserData} />
    </div>
  );
};

export default LoginPage;
