"use client";

import { setUser } from "../../lib/auth";

export default function Login() {
  const API = process.env.NEXT_PUBLIC_API_URL;

  const submit = async (e) => {
    e.preventDefault();
    const form = e.target;

    const res = await fetch(API + "/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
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
        <h2 style={styles.title}>Login</h2>

        <input name="email" placeholder="Email" style={styles.input} required />

        <input
          name="password"
          type="password"
          placeholder="Password"
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>
          Login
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
    width: 320,
    padding: 24,
    border: "1px solid #ddd",
    borderRadius: 8,
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  title: {
    marginBottom: 8,
    textAlign: "center",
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
