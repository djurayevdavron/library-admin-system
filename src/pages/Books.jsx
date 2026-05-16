import { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";

function Books() {
  const [books, setBooks] = useState([]);

  const [title, setTitle] = useState("");

  const [author, setAuthor] = useState("");

  const [description, setDescription] =
    useState("");

  const [price, setPrice] = useState("");

  const [stock, setStock] = useState("");

  const [category, setCategory] =
    useState("");

  const [editId, setEditId] = useState(null);

  const role = localStorage.getItem("role");

  const showError = (err) => {
    if (err.response?.status === 401) {
      alert("Unauthorized");
    } else if (err.response?.status === 403) {
      alert("Only admin can manage books");
    } else {
      alert("Something went wrong");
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
    getBooks();
  }, []);

  const createBook = async () => {
    try {
      await API.post("/books", {
        title,
        author,
        description,
        price: Number(price),
        stock: Number(stock),
        category,
});

      alert("Book created");

      clearForm();

      getBooks();
    } catch (err) {
      showError(err);
    }
  };

  const updateBook = async () => {
    try {
      await API.put(`/books/${editId}`, {
        title,
        author,
        description,
        price: Number(price),
        stock: Number(stock),
        category,
});

      alert("Book updated");

      clearForm();

      getBooks();
    } catch (err) {
      showError(err);
    }
  };

  const removeBook = async (id) => {
    try {
      await API.delete(`/books/${id}`);

      alert("Book deleted");

      getBooks();
    } catch (err) {
      showError(err);
    }
  };

  const editBook = (book) => {
    setEditId(book._id);

    setTitle(book.title);

    setAuthor(book.author);

    setDescription(book.description);

    setPrice(book.price);

    setStock(book.stock);

    setCategory(book.category);
  };

  const clearForm = () => {
    setEditId(null);

    setTitle("");

    setAuthor("");

    setDescription("");

    setPrice("");

    setStock("");

    setCategory("");
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#020617] text-white p-7">
        <h1 className="text-5xl font-bold mb-10">
          Books
        </h1>

        {role === "ADMIN" && (
          <div className="bg-[#0f172a] border border-slate-800 rounded-3xl p-6 mb-10 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
                className="bg-[#020617] border border-slate-700 p-4 rounded-2xl outline-none"
              />

              <input
                type="text"
                placeholder="Author"
                value={author}
                onChange={(e) =>
                  setAuthor(e.target.value)
                }
                className="bg-[#020617] border border-slate-700 p-4 rounded-2xl outline-none"
              />

              <input
                type="text"
                placeholder="Description"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
                className="bg-[#020617] border border-slate-700 p-4 rounded-2xl outline-none"
              />

              <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) =>
                  setPrice(e.target.value)
                }
                className="bg-[#020617] border border-slate-700 p-4 rounded-2xl outline-none"
              />

              <input
                type="number"
                placeholder="Stock"
                value={stock}
                onChange={(e) =>
                  setStock(e.target.value)
                }
                className="bg-[#020617] border border-slate-700 p-4 rounded-2xl outline-none"
              />

              <input
                type="text"
                placeholder="Category"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
                className="bg-[#020617] border border-slate-700 p-4 rounded-2xl outline-none"
              />
            </div>

            <button
              onClick={
                editId
                  ? updateBook
                  : createBook
              }
              className="mt-7 bg-red-600 hover:bg-red-700 transition-all duration-300 px-7 py-4 rounded-2xl font-bold text-lg"
            >
              {editId
                ? "Update Book"
                : "Add Book"}
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
          {books.map((book) => (
            <div
              key={book._id}
              className="bg-[#0f172a] border border-slate-800 rounded-3xl p-7 shadow-xl"
            >
              <h2 className="text-4xl font-bold mb-6">
                {book.title}
              </h2>

              <p className="mb-3 text-xl">
                <strong>Author:</strong>{" "}
                {book.author}
              </p>

              <p className="mb-3 text-xl">
                <strong>Description:</strong>{" "}
                {book.description}
              </p>

              <p className="mb-3 text-xl">
                <strong>Price:</strong>{" "}
                {book.price}
              </p>

              <p className="mb-3 text-xl">
                <strong>Stock:</strong>{" "}
                {book.stock}
              </p>

              <p className="mb-6 text-xl">
                <strong>Category:</strong>{" "}
                {book.category}
              </p>

              {role === "ADMIN" && (
                <div className="flex gap-4">
                  <button
                    onClick={() =>
                      editBook(book)
                    }
                    className="bg-green-600 hover:bg-green-700 transition-all duration-300 px-6 py-3 rounded-2xl font-semibold"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      removeBook(book._id)
                    }
                    className="bg-indigo-700 hover:bg-indigo-800 transition-all duration-300 px-6 py-3 rounded-2xl font-semibold"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Books;