import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  const [times, setTimes] = useState({
    tashkent: "",
    moscow: "",
    london: "",
    washington: "",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimes({
        tashkent: new Date().toLocaleTimeString(
          "en-US",
          {
            timeZone: "Asia/Tashkent",
          }
        ),

        moscow: new Date().toLocaleTimeString(
          "en-US",
          {
            timeZone: "Europe/Moscow",
          }
        ),

        london: new Date().toLocaleTimeString(
          "en-US",
          {
            timeZone: "Europe/London",
          }
        ),

        washington:
          new Date().toLocaleTimeString(
            "en-US",
            {
              timeZone:
                "America/New_York",
            }
          ),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const logout = () => {
    localStorage.clear();

    navigate("/");
  };

  return (
    <div className="bg-[#0f172a] border-b border-slate-800 text-white p-5 flex items-center justify-between">
      <div className="flex gap-7 text-lg font-semibold">
        <Link to="/books">Books</Link>

        {role === "ADMIN" && (
          <Link to="/users">Users</Link>
        )}

        <Link to="/orders">Orders</Link>
      </div>

      <div className="flex gap-6 font-semibold text-sm">
        <p>
           Tashkent: {times.tashkent}
        </p>

        <p>
           Moscow: {times.moscow}
        </p>

        <p>
           London: {times.london}
        </p>

        <p>
           Washington: {times.washington}
        </p>
      </div>

      <button
        onClick={logout}
        className="bg-red-600 hover:bg-red-700 transition-all duration-300 text-white px-6 py-3 rounded-2xl font-semibold"
      >
        Logout
      </button>
    </div>
  );
}

export default Navbar;