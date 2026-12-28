import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export async function GET() {
  const r = await db.query("SELECT p.id,p.name,p.subtitle,p.category,p.description,p.active,p.created_at, COALESCE(json_agg(json_build_object('id',v.id,'size_ml',v.size_ml,'price',v.price,'stock',v.stock)) FILTER (WHERE v.id IS NOT NULL),'[]') variants, (SELECT image_url FROM product_images i WHERE i.product_id=p.id ORDER BY i.position LIMIT 1) image FROM products p LEFT JOIN product_variants v ON v.product_id=p.id WHERE p.active=true GROUP BY p.id ORDER BY p.created_at DESC");
  return NextResponse.json({ products: r.rows });
}
