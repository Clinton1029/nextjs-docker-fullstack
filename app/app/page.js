"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("/api/db")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setUsers(data.users);
      });
  }, []);

  return (
    <main style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>🚀 Next.js + Docker + PostgreSQL + Prisma</h1>
      <h3>Database Users:</h3>
      {users.length === 0 ? (
        <p>No users yet.</p>
      ) : (
        users.map((u) => <p key={u.id}>{u.name} - {u.email}</p>)
      )}
    </main>
  );
}
