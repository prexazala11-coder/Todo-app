import React, { useEffect, useState } from "react";
import { FaCheck } from "react-icons/fa";

function Form({ handleFormdata, editData, allData, seteditData, mode }) {
  const [tododata, settododata] = useState({ task: "" });

  // const handlesettask=(e)=>{
  //     settask(e.target.value);
  // }

  const handleChange = (e) => {
    const { name, value } = e.target;
    settododata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  //submit
  const handlesubmit = (e) => {
    e.preventDefault();
    const { task } = tododata;
    if (task === "") {
      return alert("please fill the field");
    }
    handleFormdata({ task }); // Don't include ID
    settododata({ task: "" }); // Clear input
  };
  useEffect(() => {
    if (editData) {
      settododata(editData);
    }
  }, [editData]);

  //handle update
  const handleUpdate = (e) => {
    e.preventDefault();
    console.log(allData, editData, tododata);
    const index = allData.findIndex((item) => {
      return item.id === editData.id;
    });
    allData[index] = { ...editData, task: tododata.task }; //array
    // localStorage માં નવી યાદી સ્ટોર કરો
    localStorage.setItem("todoapp", JSON.stringify(allData));
    console.log({ index, allData });
    settododata({ task: "" });
    seteditData(null);
  };
  return (
    // <div className={`${mode === "light" ? "dark-mode" : "light-form"}`}>

    <div>
      <div className="main-part">
        <form
          className="todo-form"
          onSubmit={editData ? handleUpdate : handlesubmit}
        >
          <h2 className="mytodo">
            My Todos <FaCheck className="checklogo" />
          </h2>
          <div className="form-input">
            <input
              className="todo-input"
              type="text"
              placeholder="Enter your task..."
              onChange={handleChange}
              name="task"
              value={tododata.task}
            />
            <button className="btn1">{editData ? "Update" : "Add"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Form;

// const arr = [1,2,3,4,6]
// arr[4] = 5
