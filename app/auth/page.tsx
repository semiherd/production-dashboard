"use client";
import LayoutShell from "@/components/LayoutShell";
import { useStore } from "@/store/useStore";
import { useState } from "react";
import { api } from "@/lib/client";

export default function AuthPage() {
  const { user, setUser, token, setToken } = useStore();
  const [email, setEmail] = useState("admin@local");
  const [password, setPassword] = useState("admin123");

  async function login() {
    const res = await api<{token:string; user:{id:string; name:string; role:string}}>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });
    setToken(res.token);
    setUser(res.user as any);
  }
  async function logout() {
    await api("/api/auth/logout", { method: "POST" });
    setToken(null); setUser(null);
  }

  return (
    <LayoutShell>
      <h2>Authentication</h2>
      {user ? (
        <div className="card">
          <p>Signed in as <strong>{user.name}</strong> (<code>{user.role}</code>)</p>
          <p className="muted">Token: {token ? token.slice(0,12)+"…" : "—"}</p>
          <button className="button" onClick={logout}>Logout</button>
        </div>
      ) : (
        <div className="card" style={{maxWidth:420}}>
          <div style={{display:"grid", gap:10}}>
            <input className="input" placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
            <input className="input" placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
            <button className="button" onClick={login}>Login</button>
          </div>
          <p className="muted">Uses BFF mock: <code>/api/auth/login</code>.</p>
        </div>
      )}
    </LayoutShell>
  );
}
