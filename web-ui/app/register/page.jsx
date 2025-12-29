"use client";

import { setUser } from "../../lib/auth";

export default function Register() {
  const API = process.env.NEXT_PUBLIC_API_URL;

  const submit = async (e) => {
    e.preventDefault();
    const form = e.target;

    const res = await fetch(API + "/api/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name.value,
        email: form.email.value,
        password: form.password.value,
      }),
    });

    const user = await res.json();
    setUser(user);
    location.href = "/profile";
  };

  return (
    <main style={styles.container}>
      <form onSubmit={submit} style={styles.card}>
        <h2 style={styles.title}>Register reader</h2>

        <input name="name" placeholder="Name" style={styles.input} required />

        <input
          name="email"
          placeholder="Email"
          type="email"
          style={styles.input}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>
          Create account
        </button>
      </form>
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
    width: 340,
    padding: 24,
    border: "1px solid #ddd",
    borderRadius: 8,
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    gap: 12,
    backgroundColor: "#fff",
  },
  title: {
    textAlign: "center",
    marginBottom: 8,
  },
  input: {
    padding: 10,
    fontSize: 14,
    borderRadius: 4,
    border: "1px solid #ccc",
  },
  button: {
    marginTop: 8,
    padding: 10,
    fontSize: 14,
    fontWeight: "bold",
    borderRadius: 4,
    border: "none",
    cursor: "pointer",
    backgroundColor: "#0070f3",
    color: "#fff",
  },
};
