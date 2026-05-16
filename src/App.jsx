import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Books from "./pages/Books";
import Users from "./pages/Users";
import Orders from "./pages/Orders";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-black dark:bg-gray-900 dark:text-white">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />

          <Route path="/books" element={<Books />} />

          <Route path="/users" element={<Users />} />

          <Route path="/orders" element={<Orders />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;