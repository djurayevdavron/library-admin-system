import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [otp, setOtp] = useState("");

  const showError = (err) => {
    if (err.response?.status === 401) {
      alert("Unauthorized");
    } else if (err.response?.status === 403) {
      alert("Forbidden");
    } else if (err.response?.status === 409) {
      alert("User already exists");
    } else {
      alert("Something went wrong");
    }
  };

  const register = async () => {
    try {
      await API.post("/auth/register", {
        fullName,
        email,
        password,
      });

      alert("OTP yuborildi");
    } catch (err) {
      showError(err);
    }
  };

  const verifyOtp = async () => {
    try {
      await API.post("/auth/verify-otp", {
        email,
        otp,
      });

      alert("Account verified");
    } catch (err) {
      showError(err);
    }
  };

  const login = async () => {
    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      console.log(res.data);

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "role",
        res.data.data.role
      );

      alert("Login successful");

      navigate("/books");
    } catch (err) {
      showError(err);
    }
  };

  return (
    <div
      className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gradient-to-br
      from-slate-100
      via-blue-100
      to-indigo-200
      dark:from-gray-950
      dark:via-gray-900
      dark:to-black
      transition-all
      duration-500
    "
    >
      <div
        className="
        w-[420px]
        backdrop-blur-md
        bg-white/70
        dark:bg-gray-900/70
        border
        border-white/20
        dark:border-gray-800
        shadow-2xl
        rounded-3xl
        p-8
      "
      >
        <h1
          className="
          text-4xl
          font-bold
          text-center
          mb-8
          text-gray-800
          dark:text-white
        "
        >
          Library Admin
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          className="
          w-full
          bg-white/70
          dark:bg-gray-900/80
          border
          border-gray-300
          dark:border-gray-700
          focus:ring-2
          focus:ring-indigo-500
          outline-none
          p-4
          rounded-xl
          shadow-md
          dark:text-white
          mb-4
        "
          onChange={(e) =>
            setFullName(e.target.value)
          }
        />

        <input
          type="email"
          placeholder="Email"
          className="
          w-full
          bg-white/70
          dark:bg-gray-900/80
          border
          border-gray-300
          dark:border-gray-700
          focus:ring-2
          focus:ring-indigo-500
          outline-none
          p-4
          rounded-xl
          shadow-md
          dark:text-white
          mb-4
        "
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="
          w-full
          bg-white/70
          dark:bg-gray-900/80
          border
          border-gray-300
          dark:border-gray-700
          focus:ring-2
          focus:ring-indigo-500
          outline-none
          p-4
          rounded-xl
          shadow-md
          dark:text-white
          mb-4
        "
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={register}
          className="
          w-full
          bg-gradient-to-r
          from-blue-500
          to-indigo-600
          hover:scale-[1.02]
          duration-300
          text-white
          p-4
          rounded-xl
          shadow-xl
          mb-4
        "
        >
          Register
        </button>

        <input
          type="text"
          placeholder="OTP"
          className="
          w-full
          bg-white/70
          dark:bg-gray-900/80
          border
          border-gray-300
          dark:border-gray-700
          focus:ring-2
          focus:ring-indigo-500
          outline-none
          p-4
          rounded-xl
          shadow-md
          dark:text-white
          mb-4
        "
          onChange={(e) =>
            setOtp(e.target.value)
          }
        />

        <button
          onClick={verifyOtp}
          className="
          w-full
          bg-gradient-to-r
          from-yellow-400
          to-orange-500
          hover:scale-[1.02]
          duration-300
          text-white
          p-4
          rounded-xl
          shadow-xl
          mb-4
        "
        >
          Verify OTP
        </button>

        <button
          onClick={login}
          className="
          w-full
          bg-gradient-to-r
          from-green-500
          to-emerald-600
          hover:scale-[1.02]
          duration-300
          text-white
          p-4
          rounded-xl
          shadow-xl
        "
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;