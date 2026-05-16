import { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";

function Users() {
  const [users, setUsers] = useState([]);

  const showError = (err) => {
    if (err.response?.status === 403) {
      alert("Only admin can see users");
    } else {
      alert("Something went wrong");
    }
  };

  const getUsers = async () => {
    try {
      const res = await API.get("/users");

      setUsers(res.data.data);
    } catch (err) {
      showError(err);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const remove = async (id) => {
    try {
      await API.delete(`/users/${id}`);

      alert("User deleted");

      getUsers();
    } catch (err) {
      showError(err);
    }
  };

  return (
    <>
      <Navbar />

      <div
        className="
        min-h-screen
        p-7
        bg-gradient-to-br
        from-slate-100
        via-blue-100
        to-indigo-200
        dark:from-gray-950
        dark:via-gray-900
        dark:to-black
        dark:text-white
        transition-all
        duration-500
      "
      >
        <h1 className="text-4xl font-bold mb-8">
          Users
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div
              key={user._id}
              className="
              backdrop-blur-md
              bg-white/60
              dark:bg-gray-900/70
              border
              border-white/20
              dark:border-gray-800
              shadow-2xl
              rounded-2xl
              p-6
              hover:scale-[1.01]
              transition-all
              duration-300
            "
            >
              <h2 className="text-2xl font-bold mb-3">
                {user.fullName}
              </h2>

              <p className="mb-2">
                <strong>Email:</strong>{" "}
                {user.email}
              </p>

              <p className="mb-5">
                <strong>Role:</strong>{" "}
                {user.role}
              </p>

              <button
                onClick={() =>
                  remove(user._id)
                }
                className="
                bg-gradient-to-r
                from-red-500
                to-pink-600
                text-white
                px-5
                py-3
                rounded-xl
                shadow-lg
                hover:scale-105
                duration-300
              "
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Users;