import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { createSession } from "@/lib/auth";
export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();
    if (!name?.trim() || !/^\S+@\S+\.\S+$/.test(email || "") || typeof password !== "string" || password.length < 8) return NextResponse.json({ error: "Nom, email valide et mot de passe (8 caractères minimum) requis." }, { status: 400 });
    const hash = await bcrypt.hash(password, 12);
    const result = await db.query("INSERT INTO users(name,email,password_hash,role) VALUES($1,lower($2),$3,'customer') RETURNING id,name,email,role", [name.trim(), email, hash]);
    const user = result.rows[0]; await createSession(user);
    return NextResponse.json({ user }, { status: 201 });
  } catch (e: any) { return NextResponse.json({ error: e.code === "23505" ? "Cet email est déjà utilisé." : "Inscription impossible." }, { status: 400 }); }
}
