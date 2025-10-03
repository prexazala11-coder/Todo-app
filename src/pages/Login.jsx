import React, { useState } from "react";
import { Link } from "react-router-dom";

function Registerpage() {
  const [email, setemail] = useState("");
  const [password, setPassword] = useState("");
  // const [error, seterror] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // console.log({ emailError });
  // console.log({ passwordError });

  const handleemailChange = (e) => {
    setemail(e.target.value);
    if (e.target.value.length > 2) {
      setEmailError("");
    }
  };

  const handlepassChange = (e) => {
    setPassword(e.target.value);
    if (e.target.value.length > 2) {
      setPasswordError("");
    }
  };

  console.log({ emailError });
  console.log({ passwordError });

  const handlesubmit = (e) => {
    e.preventDefault();

    //example validation (optional)
    if (!email) {
      setEmailError("Email is required");
    } else {
      setEmailError("");
    }
    if (!password) {
      setPasswordError("Password is required");
    } else {
      setPasswordError("");
    }

    if (!email || !password) {
      seterror("please fill the field");
      return;
    }
    seterror(""); // Clear the error message
    setemail("");
    setPassword("");
    setEmailError("");

    //log form data to console
    console.log("Email:", email);
    console.log("Password:", password);

    //Login success
    alert("Login successfully");
  };
  return (
    <div className="login-page">
      <form onSubmit={handlesubmit}>
        <h1 className="login">LOGIN</h1>
        <h3 className="login">Welcome back !!</h3>
        <div className="label-container">
          <label className="label">Email Address:</label>
          <br />
          <input
            type="email"
            placeholder="john@doe.com"
            className="email"
            onChange={handleemailChange}
            value={email}
          />
          <br />
          <p>{emailError}</p>
          <br />
          <label>Password:</label>
          <br />
          <input
            type="password"
            placeholder="Your Pass"
            className="pass"
            onChange={handlepassChange}
            value={password}
          />
          <br />
          <p>{passwordError}</p>
          <br />
          <button className="loginbtn">Login</button>
          <p>
            <Link to="/Reg" className="reg-here">
              Register here
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Registerpage;
