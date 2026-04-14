import { useState } from "react";
import styles from "../Counter/counter.module.css";

export const Counter = () => {
  const [num, setNum] = useState(0);

  const incNum = () => {
    setNum((prev) => prev + 1);
  };

  const decNum = () => {
    setNum((prev) => {
      return prev - 1;
    });
  };

  return (
    <>
      <h1>Counter : {num}</h1>
      <button
        style={styles.button}
        onClick={() => {
          incNum();
        }}
      >
        increase
      </button>
      <button
        onClick={() => {
          decNum();
        }}
      >
        decrease
      </button>
    </>
  );
};
