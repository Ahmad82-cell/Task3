import { useContext } from "react";
import { ContextStore } from "../store/ContextStore";

export default function PageOne() {

  const { counter, increment,decrement } = useContext(ContextStore);

  return (
    <div style={{ padding: 20 }}>
      <h2>Page One</h2>

      <h3>Counter Value: {counter}</h3>

      <button onClick={increment}>
        Add +1
      </button>
      <button onClick={decrement}>
        Add -1
      </button>
    </div>
  );
}