# Book Finder App

![img_1.png](img_1.png)
A sleek and user-friendly React application to search for books using the **OpenLibrary API**, mark favorites, and retain them through local storage.

---

## Features

- **Search Books** by title or keyword using OpenLibrary.
- View **cover images**, titles, authors, and publication year.
- **Add or remove favorites** (❤️) with a single click.
- Toggle between **Search** and **Favorites** tabs.
- **Favorites persist** across sessions using `localStorage`.

---

## Live Demo

You can view a live version here: https://86gmcn-5173.csb.app/

---

## Screenshots

| Search View                | Favorites View                   |
| -------------------------- | -------------------------------- |
| ![img_2.png](img_2.png)| ![img_3.png](img_3.png) |



---

## Tech Stack

- **React** (Class components)
- **CSS Grid & Flexbox** for responsive UI
- **OpenLibrary API** for fetching book data
- **LocalStorage** for persisting favorites
- **Create React App** scaffolding

---

## Usage

1. **Clone the repository:**

   ```bash
   git clone https://github.com/chetharasipavan/Book_Search_App.git
   cd Book_Search_App
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run the app:**
   ```bash
   npm start
   ```
   The app will run at `http://localhost:3000`.

---

## Project Structure

/src
├── components/
│ ├── SearchBar.jsx
│ ├── BookCard.jsx
│ └── BookCard.css
├── App.jsx
├── App.css
└── index.js

---

## LocalStorage Behavior

Favorites are automatically saved to your browser, so they remain even after refreshing or closing the app.

---

## Future Enhancements

- Add **pagination** or infinite scroll for more results.
- Enable **sorting and filtering** (by author, year, etc.)
- Add **detailed view** for each book.
- Migrate to **React Hooks** or **TypeScript**.
- Implement **dark theme** or theming options.

---

## License

This project is open-source and available under the **MIT License**.

---

## Acknowledgements

- [OpenLibrary API](https://openlibrary.org/developers/api) for book data
- UI inspiration from [Your Sources or Projects]

---

## Contact

Created by **Chethara Sipavan** — [GitHub Profile](https://github.com/chetharasipavan)

---
