import React, { useState, useEffect, useContext } from "react";
import Nav from "../components/Nav";
import Form from "../components/Form";
import Formdata from "../components/Formdata";

import { todocontext } from "../context/Datafetching";

function Homepage() {
  const [submitdata, setsubmitdata] = useState(
    JSON.parse(localStorage.getItem("todoapp")) || []
  );

  // const [editId, seteditId] = useState("");
  const [editData, seteditData] = useState(null);

  //Add mode state
  const { mode, setmode } = useContext(todocontext);

  //localstorage useeffect (store data persistant(even after browser is closed))// Store todos in localStorage
  useEffect(() => {
    localStorage.setItem("todoapp", JSON.stringify(submitdata));
  }, [submitdata]);

  //register user data

  // Function to handle form submission from Form.jsx
  const handleFormdata = (tododata) => {
    // if (editData && editData.id) {
    //   const updated = submitdata.map((todo) =>
    //     todo.id === editData.id ? { ...todo, task: tododata.task } : todo
    //   );
    //   setsubmitdata(updated);
    //   seteditData(null); // Clear edit data after update
    // } else {
    setsubmitdata([
      ...submitdata,
      { ...tododata, id: Date.now(), completed: false },
    ]);
    // }
  };

  //delete
  const deletehandler = (id) => {
    const updatedata = submitdata.filter((todo) => todo.id !== id);
    setsubmitdata(updatedata);
  };

  //edit
  const edithandler = (id) => {
    const todoToEdit = submitdata.find((todo) => todo.id === id);
    seteditData(todoToEdit);
  };
  // const toggleMode = () => {
  //   setmode((prev) => (prevMode === "light" ? "dark" : "light"));
  // };
  //check correct
  const toggleCompleted = (id) => {
    const updated = submitdata.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    console.log(updated);
    setsubmitdata(updated);
  };

  return (
    <div className={mode === "light" ? "dark-mode" : "light-mode"}>
      {/* <Nav /> */}

      <div>
        <div className="main-part">
          <Form
            handleFormdata={handleFormdata}
            editData={editData}
            allData={submitdata}
            seteditData={seteditData}
            mode={mode}
          />
          {submitdata.length === 0 ? (
            <p className="nottaskadd">No task added.</p>
          ) : (
            <div className="todo-container">
              {submitdata.map((item) => (
                // <div className="todo-container">
                <Formdata
                  key={item.id}
                  task={item.task}
                  completed={item.completed}
                  deletehandler={() => deletehandler(item.id)} // pass completed state
                  edithandler={() => edithandler(item.id)}
                  toggleCompleted={() => toggleCompleted(item.id)} // pass toggle function
                  mode={mode}
                  id={item.id}
                />
                // </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Homepage;
