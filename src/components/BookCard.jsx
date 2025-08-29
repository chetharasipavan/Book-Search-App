import React from "react";
import "./BookCard.css"; // (Optional: for custom styles)

function buildCover(doc) {
  const id = doc.cover_i || (doc.covers && doc.covers[0]);
  return id
    ? `https://covers.openlibrary.org/b/id/${id}-M.jpg`
    : "https://via.placeholder.com/200x300?text=No+Cover";
}

const BookCard = ({ book, isFav, onToggleFavorite }) => {
  return (
    <div className="book-card">
      <img src={buildCover(book)} alt={book.title} className="book-image" />
      <h3 className="book-title">{book.title}</h3>
      <p className="book-author">
        {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
      </p>
      <p className="book-year">{book.first_publish_year || "—"}</p>

      {/* Favorite button */}
      <button className="fav-btn" onClick={() => onToggleFavorite(book)}>
        {isFav ? "❤️" : "🤍"}
      </button>
    </div>
  );
};

export default BookCard;
