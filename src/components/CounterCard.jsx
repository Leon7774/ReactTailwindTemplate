import { useState } from "react";

export default function CounterCard() {
  // React state allows us to keep track of changing data simply
  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount(count + 1);
  }

  return (
    <div className="border-2 border-cyan-400 p-8 rounded-lg max-w-[300px] text-center bg-white shadow-md">
      <h2 className="text-2xl font-bold mb-4">React Counter</h2>
      <p className="text-5xl my-5 font-bold">{count}</p>
      <button
        onClick={handleIncrement}
        className="px-4 py-2 bg-cyan-400 border-none rounded cursor-pointer font-bold text-base text-gray-800 hover:bg-cyan-500 transition-colors"
      >
        Increment
      </button>
    </div>
  );
}
