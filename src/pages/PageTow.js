import { useContext } from "react";
import { ContextStore } from "../store/ContextStore";

export default function PageTwo() {

  const { counter, increment,decrement } = useContext(ContextStore);

  return (
    <div style={{ padding: 20 }}>
      <h2>Page Two</h2>

      <p>Current Counter: {counter}</p>

      <button onClick={increment}>
        Increase +1
      </button>
            <button onClick={decrement}>
        decrement -1
      </button>
    </div>
  );
}