import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { db } from "@/lib/db";
const secret = () => new TextEncoder().encode(process.env.SESSION_SECRET || "");
export type SessionUser = { id: number; name: string; email: string; role: "customer" | "manager" | "admin" };
export async function createSession(user: SessionUser) {
  if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) throw new Error("SESSION_SECRET must contain at least 32 characters");
  const token = await new SignJWT(user).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("7d").sign(secret());
  (await cookies()).set("parfum_session", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
}
export async function currentUser(): Promise<SessionUser | null> {
  try { const token = (await cookies()).get("parfum_session")?.value; if (!token) return null; return (await jwtVerify(token, secret())).payload as unknown as SessionUser; } catch { return null; }
}
export async function requireStaff() {
  const user = await currentUser();
  if (!user || !["admin", "manager"].includes(user.role)) throw new Error("UNAUTHORIZED");
  return user;
}
export async function requireAdmin() {
  const user = await currentUser();
  if (!user || user.role !== "admin") throw new Error("FORBIDDEN");
  return user;
}
