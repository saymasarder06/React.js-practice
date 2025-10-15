import { useEffect, useState } from "react";
import ApiCall from "./ApiCall";

const App = () => {
  const [count, setCount] = useState(0); 

  useEffect(() => {
    console.log(`Count updated: ${count}`);

    return () => {
      console.log("Cleand up!");
    };
  }, [count]);

  return (
    <div className="bg-white min-h-screen">
      <div className="flex  justify-center items-center py-20 bg-indigo-50">
        <div className="p-6 bg-white rounded-xl shadow-2xl">
          <h1 className="text-5xl font-extrabold py-5 text-center text-gray-900">Count: {count}</h1>
          <div className="flex justify-center space-x-4 mt-4">
            <button
              onClick={() => setCount(count + 1)}
              className="bg-green-600 text-white font-medium px-6 py-2 rounded-lg shadow-md hover:bg-green-700 transition duration-150"
            >
              Increment
            </button>
            <button
              onClick={() => setCount(0)}
              className="bg-blue-600 text-white font-medium px-6 py-2 rounded-lg shadow-md hover:bg-blue-700 transition duration-150"
            >
              Reset
            </button>
            <button
              onClick={() => setCount(count - 1)}
              disabled={count <= 0} 
              className="bg-red-600 text-white font-medium px-6 py-2 rounded-lg shadow-md hover:bg-red-700 transition duration-150 disabled:opacity-50"
            >
              Decrement
            </button>
          </div>
        </div>
      </div>
      <ApiCall />
    </div>
  );
};

export default App;
