"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface SessionData {
  email: string;
  name: string;
  role: "admin" | "user";
}

export function SiteHeader() {
  const [session, setSession] = useState<SessionData | null>(null);

  useEffect(() => {
    fetch("/api/auth/session")
      .then((res) => res.json())
      .then((data: { session: SessionData | null }) => setSession(data.session ?? null))
      .catch(() => setSession(null));
  }, []);

  const onLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  };

  return (
    <header className="topbar wrap">
      <div className="brand">FlexForge Studio</div>
      <nav className="nav-links" aria-label="Main navigation">
        <Link href="/#template-list">Template List</Link>
        <Link href="/#modules">Modules</Link>
        <Link href="/#pricing">Pricing</Link>
        <Link href="/studio">Studio</Link>
      </nav>
      <div className="header-auth">
        {session ? (
          <>
            <span className="role-pill">{session.role}</span>
            <button type="button" className="ghost-btn" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link className="ghost-btn cta-link" href="/login">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}
