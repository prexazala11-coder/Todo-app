import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  //error state
  const [errordata, seterrordata] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const inputChangeHandler = (event) => {
    // console.log(event.target.value, event.target.name);    //first of check user ae input ma su lkhyu and second of check which input che te odkhva mate
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    //clear error for that field while typing
    seterrordata({ ...errordata, [name]: "" });
  };

  //error
  const validateForm = (event) => {
    let errors = {};
    if (!formData.username) {
      errors.username = "Username is required";
    }

    if (!formData.email) {
      errors.email = "Email is required";
    }

    if (!formData.password) {
      errors.password = "Password is required";
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = "ConfirmPassword is required";
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = "Password do not match";
    }

    seterrordata(errors);
    return errors;
  };

  console.log({ formData });
  const handleSubmit = (event) => {
    event.preventDefault();
    const errors = validateForm(); //call validation here
    console.log(errors);
    if (Object.keys(errors).length === 0) {
      console.log("Form submitted successfully");

      //Local storage ma user data save krva
      localStorage.setItem("registerData", JSON.stringify(formData)); //reg page one time j khule jyre user first time ave
      localStorage.setItem("loginData", JSON.stringify(formData)); //logout pr click kari to logindata j remove thy

      navigate("/"); //valid hoy to Home page par navigate krse
    }
  };
  return (
    <div className="reg-page">
      <h1 className="regh1">Register</h1>
      <h3 className="regh3">Let's create new account</h3>
      <form onSubmit={handleSubmit}>
        <div className="reg-container">
          <div>
            <label className="label-unm">Username:</label>
            <br />
            <input
              type="text"
              placeholder=""
              className="unm"
              name="username"
              onChange={inputChangeHandler}
              value={formData.username}
            />
          </div>
          <p>{errordata.username}</p>
          <div>
            <label className="label-em">Email Address:</label>
            <br />
            <input
              type="email"
              placeholder=""
              className="em"
              name="email"
              onChange={inputChangeHandler}
            />
          </div>
          <p>{errordata.email}</p>
          <div>
            <label className="label-pass">Password:</label>
            <br />
            <input
              type="password"
              placeholder=""
              className="pas"
              name="password"
              onChange={inputChangeHandler}
            />
          </div>
          <p>{errordata.password}</p>
          <div>
            <label className="label-cnmpass">Confirm Password:</label>
            <br />
            <input
              type="password"
              placeholder=""
              className="confirmpass"
              name="confirmPassword"
              onChange={inputChangeHandler}
            />
          </div>
          <p>{errordata.confirmPassword}</p>
        </div>
        <button className="register-btn">Register</button>
        <p>
          <Link to="/login" className="login-here">
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
