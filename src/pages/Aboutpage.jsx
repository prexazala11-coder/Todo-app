import React, { createContext, useContext } from "react";
import { todocontext } from "../context/Datafetching";

function Aboutpage() {
  const { mode } = useContext(todocontext);
  return (
    <div className={mode === "light" ? "dark-mode" : "light-mode"}>
      <div className="about-container">
        <h1 className="abouttodo">About ToDo</h1>
        <p className="underline"></p>
        <p className="aboutp">
          A to-do is list of items that{" "}
          <span className="redtext">need to be completed</span> The Items on the
          list can range from simple activities like replaying to an email, to
          more complex tasks like creating project briefs.
        </p>
        <p className="aboutp">
          The items on a to-do list are usually{" "}
          <span className="redtext">action-oriented,</span> such as "Schedule a
          meet the R&D team" or"Call back customer X." Some lists include more
          abstract goals,such as "improve your time management skills" or "learn
          how to use a new software program".
        </p>
      </div>
    </div>
  );
}

export default Aboutpage;
