import React, { useContext, useEffect, useState } from "react";
import { todocontext } from "../context/Datafetching";
import { data } from "react-router-dom";
import { BeatLoader } from "react-spinners";

function AllTodospage() {
  const { mode } = useContext(todocontext);
  const [apiTodos, setApiTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  // loading
  const todos = [
    {
      userId: 1,
      id: 1,
      title: "Do something nice for someone you care about",
      completed: false,
    },
    {
      userId: 1,
      id: 2,
      title: "Memorize a poem",
      completed: true,
    },
    {
      userId: 1,
      id: 3,
      title: "Watch a classic movie",
      completed: true,
    },
    {
      userId: 1,
      id: 4,
      title: "Watch a documentary",
      completed: false,
    },
    {
      userId: 1,
      id: 4,
      title: "Invest in cryptocurrency",
      completed: false,
    },
    {
      userId: 1,
      id: 4,
      title:
        "Contribute code or a monetary donation to an open-source software project",
      completed: false,
    },
    {
      userId: 1,
      id: 4,
      title: "Solve a Rubik's cube",
      completed: true,
    },
    {
      userId: 1,
      id: 4,
      title: "Bake pastries for yourself and neighbor",
      completed: true,
    },
    {
      userId: 1,
      id: 4,
      title: "Go see a Broadway production",
      completed: false,
    },
    {
      userId: 1,
      id: 4,
      title: "Write a thank you letter to an influential person in your life",
      completed: true,
    },
    {
      userId: 1,
      id: 4,
      title: "Invite some friends over for a game night",
      completed: false,
    },
    {
      userId: 1,
      id: 4,
      title: "Have a football scrimmage with some friends",
      completed: false,
    },
    {
      userId: 1,
      id: 4,
      title: "Text a friend you haven't talked to in a long time",
      completed: true,
    },
    {
      userId: 1,
      id: 4,
      title: "Organize pantry",
      completed: false,
    },
    {
      userId: 1,
      id: 4,
      title: "Buy a new house decoration",
      completed: true,
    },
    {
      userId: 1,
      id: 4,
      title: "Plan a vacation you've always wanted to take",
      completed: true,
    },
    {
      userId: 1,
      id: 4,
      title: "Clean out car",
      completed: false,
    },
    {
      userId: 1,
      id: 4,
      title: "Draw and color a Mandala",
      completed: true,
    },
    {
      userId: 1,
      id: 4,
      title: "Create a cookbook with favorite recipes",
      completed: true,
    },
    {
      userId: 1,
      id: 4,
      title: "Bake a pie with some friends",
      completed: false,
    },
    {
      userId: 1,
      id: 4,
      title: "Create a compost pile",
      completed: false,
    },
    {
      userId: 1,
      id: 4,
      title: "Take a hike at a local park",
      completed: true,
    },
    {
      userId: 1,
      id: 4,
      title: "Take a class at local community center that interests you",
      completed: true,
    },
    {
      userId: 1,
      id: 4,
      title: "Research a topic interested in",
      completed: true,
    },
    {
      userId: 1,
      id: 4,
      title: "Plan a trip to another country",
      completed: false,
    },
    {
      userId: 1,
      id: 4,
      title: "Improve touch typing",
      completed: false,
    },
    {
      userId: 1,
      id: 4,
      title: "Learn Express.js",
      completed: false,
    },
    {
      userId: 1,
      id: 4,
      title: "Learn calligraphy",
      completed: false,
    },
    {
      userId: 1,
      id: 4,
      title: "Have a photo session with some friends",
      completed: true,
    },
    {
      userId: 1,
      id: 4,
      title: "Go to the gym",
      completed: true,
    },
  ];

  const getApiData = async () => {
    //true
    setLoading(true);
    const response = await fetch("https://jsonplaceholder.typicode.com/todos", {
      method: "GET",
    });
    console.log(response);
    if (response.ok) {
      const data = await response.json();
      console.log("Api data:", data);
      setApiTodos(data);
      // false
      setLoading(false);
    }
  };

  useEffect(() => {
    getApiData();
  }, []);

  return (
    <div className={mode === "light" ? "dark-mode" : "light-mode"}>
      <div className="alltodo-main">
        <div className="alltodos-container">
          <h1 className="list-todo">List of ToDos</h1>
          <p className="underline1"></p>

          <div className="todos-list">
            {/* // loading  */}
            {loading ? (
              <p>
                <BeatLoader />
              </p>
            ) : (
              [...todos].map(
                (
                  item //todos ma bdha todoobject store thy map function chale tyre array mathi ek ek item ape che single item ne koi pn name api sako
                ) => (
                  <p key={item.id} className="firsttodo">
                    {item.title}
                    <span>
                      <button
                        className={item.completed ? "completed" : "pending"}
                      >
                        {item.completed ? "Completed" : "Pending"}
                      </button>
                    </span>
                  </p>
                )
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AllTodospage;
