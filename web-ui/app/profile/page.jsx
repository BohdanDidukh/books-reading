"use client";

import { useEffect, useState } from "react";
import { getUser, logout } from "../../lib/auth";

export default function Profile() {
  const API = process.env.NEXT_PUBLIC_API_URL;
  const [user, setUser] = useState(null);
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    const u = getUser();
    if (!u) location.href = "/login";
    setUser(u);
  }, []);

  useEffect(() => {
    if (!user) return;
    fetch(API + "/api/books/user/" + user.id)
      .then((r) => r.json())
      .then(setBooks);
  }, [user]);

  const addBook = async () => {
    if (!title.trim()) return;
    await fetch(API + "/api/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, userId: user.id }),
    });
    setTitle("");
    location.reload();
  };

  const deleteAccount = async () => {
    if (!confirm("Are you sure you want to delete your account?")) return;
    await fetch(API + "/api/users/" + user.id, { method: "DELETE" });
    logout();
    location.href = "/";
  };

  if (!user) return null;

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Reader profile</h2>

        <div style={styles.info}>
          <p>
            <b>Name:</b> {user.name}
          </p>
          <p>
            <b>Email:</b> {user.email}
          </p>
        </div>

        <h3 style={styles.subtitle}>My books</h3>

        {books.length === 0 && <p style={styles.empty}>No books yet</p>}

        <ul style={styles.list}>
          {books.map((b) => (
            <li key={b.id} style={styles.listItem}>
              {b.title}
            </li>
          ))}
        </ul>

        <div style={styles.addBook}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="New book title"
            style={styles.input}
          />
          <button onClick={addBook} style={styles.addButton}>
            Add book
          </button>
        </div>

        <hr style={styles.hr} />

        <button onClick={deleteAccount} style={styles.deleteButton}>
          Delete personal data
        </button>
      </div>
    </main>
  );
}

const styles = {
  container: {
    minHeight: "70vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: 40,
  },
  card: {
    width: 420,
    padding: 24,
    border: "1px solid #ddd",
    borderRadius: 8,
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    backgroundColor: "#fff",
  },
  title: {
    textAlign: "center",
    marginBottom: 16,
  },
  info: {
    marginBottom: 16,
  },
  subtitle: {
    marginBottom: 8,
  },
  empty: {
    fontStyle: "italic",
    color: "#777",
    marginBottom: 8,
  },
  list: {
    paddingLeft: 18,
    marginBottom: 12,
  },
  listItem: {
    marginBottom: 6,
  },
  addBook: {
    display: "flex",
    gap: 8,
    marginTop: 8,
  },
  input: {
    flex: 1,
    padding: 8,
    borderRadius: 4,
    border: "1px solid #ccc",
  },
  addButton: {
    padding: "8px 12px",
    borderRadius: 4,
    border: "none",
    backgroundColor: "#0070f3",
    color: "#fff",
    cursor: "pointer",
  },
  hr: {
    margin: "16px 0",
  },
  deleteButton: {
    width: "100%",
    padding: 10,
    borderRadius: 4,
    border: "none",
    backgroundColor: "#e00",
    color: "#fff",
    cursor: "pointer",
  },
};
