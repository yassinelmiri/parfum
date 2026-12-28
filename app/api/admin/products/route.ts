import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireStaff } from "@/lib/auth";
export async function POST(req: Request) {
  try {
    await requireStaff(); const b = await req.json();
    if (!b.name?.trim() || !Array.isArray(b.variants) || !b.variants.length) return NextResponse.json({ error: "Nom et au moins un format requis." }, { status: 400 });
    const c = await db.connect();
    try { await c.query("BEGIN"); const p = await c.query("INSERT INTO products(name,subtitle,category,description,active) VALUES($1,$2,$3,$4,true) RETURNING id", [b.name,b.subtitle || "",b.category || "unisex",b.description || ""]); const id=p.rows[0].id;
      if (b.image) await c.query("INSERT INTO product_images(product_id,image_url,position) VALUES($1,$2,0)",[id,b.image]);
      for (const v of b.variants) await c.query("INSERT INTO product_variants(product_id,size_ml,price,stock) VALUES($1,$2,$3,$4)",[id,Number(v.size_ml),Number(v.price),Number(v.stock || 0)]);
      await c.query("COMMIT"); return NextResponse.json({ id }, { status: 201 });
    } catch(e) { await c.query("ROLLBACK"); throw e; } finally { c.release(); }
  } catch { return NextResponse.json({ error: "Accès refusé ou données invalides." }, { status: 403 }); }
}
