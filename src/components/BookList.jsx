import BookCard from "./BookCard";

function BookList({ books }) {
  if (!books.length) {
    return <p>Search for a book to see results!</p>;
  }

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "20px",
        marginTop: "30px",
      }}
    >
      {books.map((book) => (
        <BookCard key={book.id} info={book.volumeInfo} />
      ))}
    </div>
  );
}

export default BookList;
