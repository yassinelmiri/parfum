import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireStaff } from "@/lib/auth";
export async function GET() { try { await requireStaff(); const r=await db.query("SELECT r.*,u.name,p.name product_name FROM reviews r JOIN users u ON u.id=r.user_id JOIN products p ON p.id=r.product_id ORDER BY r.created_at DESC"); return NextResponse.json({reviews:r.rows}); } catch { return NextResponse.json({error:"Accès refusé"},{status:403}); } }
export async function PATCH(req: Request) { try { await requireStaff(); const {id,status,reply}=await req.json(); if(!["published","hidden","rejected"].includes(status)) return NextResponse.json({error:"Statut invalide"},{status:400}); await db.query("UPDATE reviews SET status=$1,admin_reply=$2,updated_at=now() WHERE id=$3",[status,reply || null,id]); return NextResponse.json({ok:true}); } catch { return NextResponse.json({error:"Accès refusé"},{status:403}); } }
