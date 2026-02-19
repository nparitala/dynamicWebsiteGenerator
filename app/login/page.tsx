"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Role = "admin" | "user";

export default function LoginPage() {
  const router = useRouter();

  const [nextPath, setNextPath] = useState("/");
  const [email, setEmail] = useState("user@flexforge.com");
  const [password, setPassword] = useState("User@123");
  const [role, setRole] = useState<Role>("user");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const next = params.get("next") ?? "/";
    const requestedRole = params.get("role") === "admin" ? "admin" : "user";

    setNextPath(next);
    setRole(requestedRole);
    setEmail(requestedRole === "admin" ? "admin@flexforge.com" : "user@flexforge.com");
    setPassword(requestedRole === "admin" ? "Admin@123" : "User@123");
  }, []);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role })
    });

    const payload = (await response.json()) as { ok: boolean; error?: string };

    setLoading(false);

    if (!response.ok || !payload.ok) {
      setError(payload.error ?? "Login failed");
      return;
    }

    router.push(nextPath);
    router.refresh();
  };

  return (
    <main className="wrap auth-page">
      <section className="auth-card">
        <h1>Login</h1>
        <p>Admin can build websites. User can browse and buy.</p>

        <form onSubmit={onSubmit} className="auth-form">
          <label>
            Role
            <select value={role} onChange={(e) => setRole(e.target.value as Role)}>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
          </label>

          <label>
            Email
            <input value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>

          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </label>

          {error ? <p className="auth-error">{error}</p> : null}

          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <div className="auth-hint">
          <p>`admin@flexforge.com / Admin@123`</p>
          <p>`user@flexforge.com / User@123`</p>
        </div>

        <Link href="/" className="ghost-btn cta-link">
          Back to Home
        </Link>
      </section>
    </main>
  );
}
