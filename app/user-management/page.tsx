"use client";
import LayoutShell from "@/components/LayoutShell";
import { api } from "@/lib/client";
import { useEffect, useState } from "react";

type User = { id:string; name:string; email:string; role:"operator"|"engineer"|"manager"|"admin" };

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>([]);
  useEffect(()=>{ api<User[]>("/api/users").then(setUsers).catch(console.error); }, []);

  return (
    <LayoutShell>
      <h2>User Management</h2>
      <div className="card">
        <table className="table">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="muted">Mocked via BFF <code>/api/users</code>. Replace later with Flask service.</p>
      </div>
    </LayoutShell>
  );
}
