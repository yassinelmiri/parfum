-- Riheti fixed perfume pricing for every existing product.
-- Existing stock is preserved; newly created size variants inherit the product's highest current stock.
WITH stock_by_product AS (
  SELECT product_id, COALESCE(MAX(stock), 0) AS stock
  FROM product_variants
  GROUP BY product_id
)
INSERT INTO product_variants (product_id, size_ml, price, stock)
SELECT p.id, sizes.size_ml, sizes.price, COALESCE(s.stock, 0)
FROM products p
LEFT JOIN stock_by_product s ON s.product_id = p.id
CROSS JOIN (VALUES (20, 24.00), (30, 40.00), (50, 49.00)) AS sizes(size_ml, price)
ON CONFLICT (product_id, size_ml)
DO UPDATE SET price = EXCLUDED.price;
