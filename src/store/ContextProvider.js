import { useState, useEffect } from "react";
import { ContextStore } from "./ContextStore";

export default function ContextProvider({ children }) {

  const [counter, setCounter] = useState(() => {
    const saved = localStorage.getItem("my_counter");
    return saved ? Number(saved) : 0;
  });

  useEffect(() => {
    localStorage.setItem("my_counter", counter);
  }, [counter]);

  const increment = () => setCounter(prev => prev + 1);
  const decrement=()=>setCounter(prev=> prev -1);

  return (
    <ContextStore.Provider value={{ counter, increment ,decrement}}>
      {children}
    </ContextStore.Provider>
  );
}