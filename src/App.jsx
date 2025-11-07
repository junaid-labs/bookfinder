import { useState } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Function to fetch books from Google Books API
  const fetchBooks = async (query) => {
    if (!query || query.trim() === "") {
      setBooks([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await axios.get(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
          query
        )}&maxResults=20`
      );
      setBooks(res.data.items || []);
    } catch (err) {
      setError("❌ Failed to fetch books. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>📚 BookFinder</h1>

      {/* Search bar for user input */}
      <SearchBar onSearch={fetchBooks} />

      {/* Loading & Error messages */}
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Display the books */}
      <BookList books={books} />
    </div>
  );
}

export default App;
