import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { currentUser } from "@/lib/auth";
export async function POST(req: Request) {
  const b = await req.json(); const user = await currentUser();
  if (!b.items?.length || !b.customer_name?.trim() || !b.phone?.trim()) return NextResponse.json({ error: "Nom, téléphone et produit requis." }, { status: 400 });
  const c = await db.connect();
  try {
    await c.query("BEGIN"); let total=0;
    const order = await c.query("INSERT INTO orders(user_id,customer_name,phone,address,note,status,total) VALUES($1,$2,$3,$4,$5,'new',0) RETURNING id", [user?.id || null,b.customer_name,b.phone,b.address || "",b.note || ""]);
    for (const item of b.items) {
      const v = await c.query("SELECT v.id,v.price,v.stock,p.name FROM product_variants v JOIN products p ON p.id=v.product_id WHERE v.id=$1 AND p.active=true FOR UPDATE", [item.variant_id]);
      if (!v.rows[0] || v.rows[0].stock < Number(item.quantity)) throw new Error("STOCK");
      const row=v.rows[0], qty=Number(item.quantity); total += Number(row.price)*qty;
      await c.query("UPDATE product_variants SET stock=stock-$1 WHERE id=$2",[qty,row.id]);
      await c.query("INSERT INTO order_items(order_id,variant_id,product_name,size_ml,unit_price,quantity) VALUES($1,$2,$3,$4,$5,$6)",[order.rows[0].id,row.id,row.name,item.size_ml,row.price,qty]);
    }
    await c.query("UPDATE orders SET total=$1 WHERE id=$2",[total,order.rows[0].id]);
    await c.query("INSERT INTO order_status_history(order_id,status,changed_by) VALUES($1,'new',$2)",[order.rows[0].id,user?.id || null]);
    await c.query("COMMIT"); return NextResponse.json({ order_id: order.rows[0].id,total },{status:201});
  } catch(e) { await c.query("ROLLBACK"); return NextResponse.json({error:e instanceof Error && e.message==="STOCK" ? "Stock insuffisant." : "Impossible d'enregistrer la commande."},{status:400}); } finally { c.release(); }
}
