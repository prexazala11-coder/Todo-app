import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const loginData = localStorage.getItem("loginData");
  const registerData = localStorage.getItem("registerData");

  if (!registerData && !loginData) {
    return <Navigate to={"/reg"} />; //register pn nthi kryu and login pn nthi kryu to ene reg page pr mokli dese
  } else if (registerData && !loginData) {
    return <Navigate to={"/login"} />; // register kryu che pn login nthi kryu to ene login page par mokli dese
  } else {
    return children;
  }
};

export default ProtectedRoute;
