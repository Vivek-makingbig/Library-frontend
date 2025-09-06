import React, { useState } from 'react';
import './App.css';

function App() {
  const [issuedBooks, setIssuedBooks] = useState([]); // store issued books
  const [showIssued, setShowIssued] = useState(false); // control div visibility

  async function handleSubmit(e) {
    e.preventDefault();
    const bookName = e.target.book.value;
    const authorName = e.target.author.value;
    const yearOfPublication = e.target.year.value;
    const issueDate = e.target.issue.value;

    // add new issued book to state
    const newBook = {
      bookName,
      authorName,
      yearOfPublication,
      issueDate,
    };
    setIssuedBooks([...issuedBooks, newBook]);

    e.target.reset();
  }

  return (
    <div id="container">
      <form id="form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter the book name..." name="book" required />
        <input type="text" placeholder="Enter the author name..." name="author" required />
        <input type="number" placeholder="Enter the publication year..." name="year" required />
        <input type="date" placeholder="Enter issue time..." name="issue" required />
        <button type="submit">Issue book</button>
        <button
          type="button"
          name="issued_books"
          onClick={() => setShowIssued(!showIssued)}
        >
          Issued books
        </button>
      </form>

      {/* Issued books div */}
      {showIssued && (
        <div className="issued-list">
          <h3>📚 Issued Books</h3>
          {issuedBooks.length === 0 ? (
            <p>No books issued yet.</p>
          ) : (
            <ul>
              {issuedBooks.map((book, index) => (
                <li key={index}>
                  <strong>{book.bookName}</strong> by {book.authorName}  
                  ({book.yearOfPublication}) – Issued on {book.issueDate}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
