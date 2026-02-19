import { NextResponse } from "next/server";
import { SESSION_COOKIE, UserRole, encodeSession } from "@/lib/auth";
import { authenticateUser } from "@/lib/users";

interface LoginBody {
  email?: string;
  password?: string;
  role?: UserRole;
}

export async function POST(request: Request) {
  const body = (await request.json()) as LoginBody;
  const email = body.email?.trim();
  const password = body.password;
  const role = body.role;

  if (!email || !password || (role !== "admin" && role !== "user")) {
    return NextResponse.json({ ok: false, error: "Invalid login payload." }, { status: 400 });
  }

  const user = authenticateUser(email, password, role);

  if (!user) {
    return NextResponse.json({ ok: false, error: "Invalid credentials." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true, user: { email: user.email, name: user.name, role: user.role } });
  response.cookies.set({
    name: SESSION_COOKIE,
    value: encodeSession({ email: user.email, name: user.name, role: user.role }),
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });

  return response;
}
