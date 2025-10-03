import React, { useContext, useState } from "react";
import { FaCheck } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import { BsCloudSunFill, BsFillMoonStarsFill } from "react-icons/bs";
import { todocontext } from "../context/Datafetching";
import LogoutModal from "./LogoutModal";

function Nav() {
  const { mode, toggleMode } = useContext(todocontext);
  const navigate = useNavigate(); // useNavigate hook
  const [showModal, setShowModal] = useState(false); // modal visibility state  //pela showmodal close che etle hide che

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("loginData"); // local storage clear
    setShowModal(false); // modal hide   /close che etle hide rese
    navigate("/login"); // redirect to login page
  };

  // Cancel function
  const handleCancel = () => {
    setShowModal(false); // modal hide
  };

  return (
    <div>
      <div className="main-container-width">
        <div className="head">
          <h2 className="logo">
            Todo
            <FaCheck className="checklogo" />
          </h2>
          <div className="links">
            <NavLink to="/" className="home">
              Home
            </NavLink>
            <NavLink to="/about" className="about">
              About
            </NavLink>
            <NavLink to="/alltodo" className="alltodo">
              All Todos
            </NavLink>
            {/* <NavLink to="/login">Login</NavLink>
            <NavLink to="/reg">Register</NavLink> */}
          </div>

          {mode === "light" ? (
            <BsCloudSunFill className="suncloud" onClick={toggleMode} />
          ) : (
            <BsFillMoonStarsFill className="suncloud" onClick={toggleMode} />
          )}

          {/* Logout button */}
          <button className="btn" onClick={() => setShowModal(true)}>
            Logout
          </button>
        </div>
      </div>

      {/* Modal conditionally render  */}
      {showModal && (
        <LogoutModal onCancel={handleCancel} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default Nav;
