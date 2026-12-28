import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const result = await db.query(`
    SELECT p.id AS product_id,
      COALESCE(rv.rating, 0)::numeric(3,2) AS rating,
      COALESCE(rv.review_count, 0)::int AS review_count,
      COALESCE(sl.sold_count, 0)::int AS sold_count
    FROM products p
    LEFT JOIN LATERAL (
      SELECT AVG(r.rating) AS rating, COUNT(*) AS review_count
      FROM reviews r WHERE r.product_id = p.id AND r.status = 'published'
    ) rv ON true
    LEFT JOIN LATERAL (
      SELECT SUM(oi.quantity) AS sold_count
      FROM product_variants v
      JOIN order_items oi ON oi.variant_id = v.id
      JOIN orders o ON o.id = oi.order_id
      WHERE v.product_id = p.id AND o.status NOT IN ('cancelled','rejected')
    ) sl ON true
    WHERE p.active = true
  `);
  return NextResponse.json({ metrics: result.rows });
}
