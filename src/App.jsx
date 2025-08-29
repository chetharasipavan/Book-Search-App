import React, { Component } from "react";
import SearchBar from "./components/SearchBar";
import BookCard from "./components/BookCard";
import "./App.css";

const API = "https://openlibrary.org/search.json";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      books: [],
      favorites: JSON.parse(localStorage.getItem("favorites")) || {},
      loading: false,
      activeTab: "search",
    };

    this.handleSearch = this.handleSearch.bind(this);
    this.toggleFavorite = this.toggleFavorite.bind(this);
    this.switchTab = this.switchTab.bind(this);
  }

  async handleSearch(query) {
    if (!query.trim()) return;

    this.setState({ loading: true });

    try {
      const res = await fetch(`${API}?q=${encodeURIComponent(query)}&limit=12`);
      const data = await res.json();
      this.setState({ books: data.docs || [] });
    } catch (err) {
      console.error("Error fetching books:", err);
    } finally {
      this.setState({ loading: false });
    }
  }

  toggleFavorite(book) {
    this.setState((prevState) => {
      const isFav = prevState.favorites[book.key];
      const newFavs = { ...prevState.favorites };

      if (isFav) {
        delete newFavs[book.key];
      } else {
        newFavs[book.key] = book;
      }

      // Save to localStorage
      localStorage.setItem("favorites", JSON.stringify(newFavs));

      return { favorites: newFavs };
    });
  }

  switchTab(tab) {
    this.setState({ activeTab: tab });
  }

  render() {
    const { books, favorites, loading, activeTab } = this.state;
    const favoriteBooks = Object.values(favorites);

    return (
      <div className="app-container">
        <h1 className="app-title">Book Finder</h1>

        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === "search" ? "active" : ""}`}
            onClick={() => this.switchTab("search")}
          >
            Home
          </button>
          <button
            className={`tab-btn ${activeTab === "favorites" ? "active" : ""}`}
            onClick={() => this.switchTab("favorites")}
          >
            ❤️{favoriteBooks.length}
          </button>
        </div>

        {activeTab === "search" && (
          <>
            <SearchBar onSearch={this.handleSearch} />
            {loading && <p className="loading">Loading...</p>}
            <div className="book-grid">
              {books.map((book) => (
                <BookCard
                  key={book.key}
                  book={book}
                  isFav={!!favorites[book.key]}
                  onToggleFavorite={this.toggleFavorite}
                />
              ))}
            </div>
          </>
        )}

        {activeTab === "favorites" && (
          <div
            className={`book-grid ${favoriteBooks.length === 0 ? "empty" : ""}`}
          >
            {favoriteBooks.length === 0 ? (
              <p className="fav-txt">No favorites yet. Add some ❤️</p>
            ) : (
              favoriteBooks.map((book) => (
                <BookCard
                  key={book.key}
                  book={book}
                  isFav={true}
                  onToggleFavorite={this.toggleFavorite}
                />
              ))
            )}
          </div>
        )}
      </div>
    );
  }
}

export default App;
