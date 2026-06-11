import { useState } from "react";

export default function useCount(initialCount) {
  const [count, setCount] = useState(initialCount);

  const increment = () => {
    setCount((prev) => prev + 1);
  };

  return [count, increment];
}
