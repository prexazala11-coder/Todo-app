import React, { createContext, useState } from "react";

export const todocontext = createContext();
function Datafetching({ children }) {
  const [mode, setmode] = useState("light");
  const toggleMode = () => {
    if (mode === "light") {
      setmode("dark");
    } else {
      setmode("light");
    }
  };
  return (
    <>
      <todocontext.Provider value={{ mode, toggleMode }}>
        {children}
      </todocontext.Provider>
    </>
  );
}

export default Datafetching;
