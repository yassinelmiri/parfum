import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { createSession } from "@/lib/auth";
export async function POST(req: Request) {
  const { email, password } = await req.json();
  const r = await db.query("SELECT id,name,email,password_hash,role FROM users WHERE email=lower($1) AND active=true", [email || ""]);
  const u = r.rows[0];
  if (!u || !await bcrypt.compare(password || "", u.password_hash)) return NextResponse.json({ error: "Email ou mot de passe incorrect." }, { status: 401 });
  const user = { id: u.id, name: u.name, email: u.email, role: u.role }; await createSession(user);
  return NextResponse.json({ user });
}
