import { UserRole } from "@/lib/auth";

interface AppUser {
  email: string;
  password: string;
  name: string;
  role: UserRole;
}

const USERS: AppUser[] = [
  {
    email: "admin@flexforge.com",
    password: "Admin@123",
    name: "Studio Admin",
    role: "admin"
  },
  {
    email: "user@flexforge.com",
    password: "User@123",
    name: "Retail Customer",
    role: "user"
  }
];

export const authenticateUser = (email: string, password: string, role: UserRole): Omit<AppUser, "password"> | null => {
  const found = USERS.find((user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password && user.role === role);
  if (!found) return null;
  const { password: _password, ...safeUser } = found;
  return safeUser;
};
