import { useEffect, useState } from "react";

const ApiCall = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      const data = await response.json();
      setUsers(data);
    };

    fetchUser();
  }, []);

  console.log("All", users);

  return (
    <div className="p-10 bg-gray-50">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Call from API (Users)
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {
        users.map((user) => (
          <div key={user.id} className="p-5 border border-green-400 bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300">
            <h1 className="text-xl font-semibold text-indigo-600 mb-1">Name: {user.name}</h1>
            <p className="text-sm text-gray-600">Username: <span className="font-medium">@{user.username}</span></p>
            <p className="text-sm text-gray-600">Email: {user.email}</p>
            <p className="text-sm text-gray-600">Phone: {user.phone}</p>
          </div>
        ))
        }
      </div>
    </div>
  );
};

export default ApiCall;