import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const result = await db.query(`
    SELECT p.id AS product_id,
      COALESCE(AVG(r.rating) FILTER (WHERE r.status = 'published'), 0)::numeric(3,2) AS rating,
      COUNT(DISTINCT r.id) FILTER (WHERE r.status = 'published')::int AS review_count,
      COALESCE(SUM(oi.quantity) FILTER (WHERE o.status NOT IN ('cancelled','rejected')), 0)::int AS sold_count
    FROM products p
    LEFT JOIN reviews r ON r.product_id = p.id
    LEFT JOIN product_variants v ON v.product_id = p.id
    LEFT JOIN order_items oi ON oi.variant_id = v.id
    LEFT JOIN orders o ON o.id = oi.order_id
    WHERE p.active = true
    GROUP BY p.id
  `);
  return NextResponse.json({ metrics: result.rows });
}
