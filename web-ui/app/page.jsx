"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getUser } from "../lib/auth";

export default function Home() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [books, setBooks] = useState([]);

  const API = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    setUser(getUser());
    setReady(true);

    fetch(API + "/api/books")
      .then((res) => res.json())
      .then(setBooks)
      .catch(() => setBooks([]));
  }, []);

  if (!ready) return null;

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Online Reading System</h1>
        <p style={styles.subtitle}>Variant 5 — Reader & Book Management</p>

        <p style={styles.text}>
          This system allows readers to register, manage their personal data and
          keep a list of books for online reading.
        </p>

        {!user && (
          <div style={styles.actions}>
            <Link href="/login">
              <button style={styles.primary}>Login</button>
            </Link>
            <Link href="/register">
              <button style={styles.secondary}>Register</button>
            </Link>
          </div>
        )}

        {user && (
          <div style={styles.actions}>
            <p style={styles.welcome}>
              Welcome back, <b>{user.name}</b>
            </p>
            <Link href="/profile">
              <button style={styles.primary}>Go to profile</button>
            </Link>
          </div>
        )}

        <div style={styles.books}>
          <h3 style={{ marginBottom: 12 }}>Available books</h3>

          {books.length === 0 && (
            <p style={{ color: "#777" }}>No books available</p>
          )}

          {books.map((b) => (
            <div key={b.id} style={styles.book}>
              <div>
                <b>{b.title}</b>
                {b.author && <span> — {b.author}</span>}
              </div>
              <div style={styles.meta}>
                {b.genre && <span>{b.genre}</span>}
                {b.language && <span> · {b.language}</span>}
                {b.country && <span> · {b.country}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

const styles = {
  container: {
    minHeight: "70vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    width: 520,
    padding: 32,
    borderRadius: 10,
    border: "1px solid #ddd",
    boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
    textAlign: "center",
    backgroundColor: "#fff",
  },
  title: {
    marginBottom: 8,
  },
  subtitle: {
    marginBottom: 16,
    color: "#555",
  },
  text: {
    fontSize: 14,
    color: "#666",
    marginBottom: 24,
  },
  actions: {
    display: "flex",
    gap: 12,
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: 24,
  },
  primary: {
    padding: "10px 18px",
    borderRadius: 6,
    border: "none",
    backgroundColor: "#0070f3",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },
  secondary: {
    padding: "10px 18px",
    borderRadius: 6,
    border: "1px solid #0070f3",
    backgroundColor: "#fff",
    color: "#0070f3",
    fontWeight: "bold",
    cursor: "pointer",
  },
  welcome: {
    marginBottom: 12,
  },
  books: {
    marginTop: 32,
    textAlign: "left",
  },
  book: {
    padding: "10px 12px",
    borderRadius: 6,
    border: "1px solid #eee",
    marginBottom: 10,
    backgroundColor: "#fafafa",
  },
  meta: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },
};
