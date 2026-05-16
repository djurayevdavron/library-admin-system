import { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";

function Orders() {
  const [orders, setOrders] = useState([]);

  const [books, setBooks] = useState([]);

  const [bookId, setBookId] = useState("");

  const [quantity, setQuantity] = useState(1);

  const role = localStorage.getItem("role");

  const showError = (err) => {
    console.log(err.response);

    if (err.response?.status === 409) {
      alert(
        "You already have active order for this book"
      );
    } else if (
      err.response?.status === 400
    ) {
      alert("Not enough stock");
    } else if (
      err.response?.status === 401
    ) {
      alert("Unauthorized");
    } else if (
      err.response?.status === 403
    ) {
      alert("Forbidden");
    } else if (
      err.response?.data?.message
    ) {
      alert(err.response.data.message);
    } else {
      alert("Something went wrong");
    }
  };

  const getOrders = async () => {
    try {
      const res = await API.get("/orders");

      setOrders(res.data.data);
    } catch (err) {
      showError(err);
    }
  };

  const getBooks = async () => {
    try {
      const res = await API.get("/books");

      setBooks(res.data.data);
    } catch (err) {
      showError(err);
    }
  };

  useEffect(() => {

  const role =
    JSON.parse(
      atob(
        localStorage
          .getItem("token")
          .split(".")[1]
      )
    ).role;

  if (role === "ADMIN") {
    getOrders();
  }

  getBooks();

}, []);

  const createOrder = async () => {
    try {
      await API.post("/orders", {
        bookId,
        quantity,
      });

      alert("Order created");

      getOrders();

      getBooks();
    } catch (err) {
      showError(err);
    }
  };

  const remove = async (id) => {
    try {
      await API.delete(`/orders/${id}`);

      alert(
        "Order cancelled and stock restored"
      );

      getOrders();

      getBooks();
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
          Orders
        </h1>

        {role === "USER" && (
          <div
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
            mb-8
          "
          >
            <h2 className="text-2xl font-bold mb-5">
              Create Order
            </h2>

            <select
              onChange={(e) =>
                setBookId(e.target.value)
              }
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
            >
              <option>Select Book</option>

              {books.map((book) => (
                <option
                  key={book._id}
                  value={book._id}
                >
                  {book.title} | Stock:
                  {book.stock}
                </option>
              ))}
            </select>

            <input
              type="number"
              value={quantity}
              onChange={(e) =>
                setQuantity(
                  Number(e.target.value)
                )
              }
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
            />

            <button
              onClick={createOrder}
              className="
              bg-gradient-to-r
              from-blue-500
              to-indigo-600
              hover:scale-105
              duration-300
              text-white
              px-6
              py-3
              rounded-xl
              shadow-xl
            "
            >
              Create Order
            </button>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map((order) => (
            <div
              key={order._id}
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
              <p className="mb-3">
                <strong>Book:</strong>{" "}
                {order.bookId?.title}
              </p>

              <p className="mb-3">
                <strong>User:</strong>{" "}
                {order.userId?.fullName}
              </p>

              <p className="mb-3">
                <strong>Quantity:</strong>{" "}
                {order.quantity}
              </p>

              <p className="mb-5">
                <strong>Status:</strong>{" "}
                {order.status}
              </p>

              <button
                onClick={() =>
                  remove(order._id)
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
                Cancel Order
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Orders;