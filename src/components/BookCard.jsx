function BookCard({ info }) {
  const { title, authors, imageLinks, infoLink, publishedDate } = info;

  return (
    <div
      style={{
        width: "200px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "10px",
        backgroundColor: "#f8f8f8",
        textAlign: "center",
      }}
    >
      <img
        src={imageLinks?.thumbnail || "https://via.placeholder.com/150"}
        alt={title}
        style={{ width: "120px", height: "170px", objectFit: "cover" }}
      />
      <h4>{title}</h4>
      <p>{authors ? authors.join(", ") : "Unknown Author"}</p>
      <p>{publishedDate}</p>
      <a href={infoLink} target="_blank" rel="noreferrer">
        <button
          style={{
            padding: "6px 12px",
            marginTop: "5px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          View More
        </button>
      </a>
    </div>
  );
}

export default BookCard;
