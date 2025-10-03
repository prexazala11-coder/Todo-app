import React from "react";
import { FaCheck } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Formdata({
  id,
  task,
  completed,
  deletehandler,
  edithandler,
  toggleCompleted,
  mode,
}) {
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate(`/todo/${id}`);
  };
  return (
    <div className={mode === "light" ? "light" : "nav"}>
      <div
        className="todo-card"
        style={{
          backgroundColor: mode === "light" ? "#fff6b0" : "#fff6b0",
          color: mode === "light" ? "#000" : "#fff",
        }}
      >
        <p
          style={{
            textDecoration: completed ? "line-through" : "none",
            color: completed ? "#999" : "#000",
          }}
        >
          {task}
        </p>
        <div className="todo-icons">
          <FaCheck
            className={`check ${completed ? "checked" : ""}`}
            onClick={toggleCompleted}
            title={completed ? "Mark as incomplete" : "Mark as complete"}
          />
          <FaEdit className="edit" onClick={edithandler} />
          <FaTrash className="delete" onClick={deletehandler} />
          <FaArrowRight className="arrow" onClick={handleNavigate} />
        </div>
      </div>
    </div>
  );
}

export default Formdata;
