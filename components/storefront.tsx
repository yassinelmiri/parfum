"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Menu, Minus, Plus, ShoppingBag, Sparkles, X } from "lucide-react";

type Locale = "ar" | "fr";
type Category = "all" | "men" | "women" | "oriental" | "unisex";

type Product = {
  id: number;
  name: string;
  subtitle: string;
  category: Exclude<Category, "all">;
  image: string;
  price: number;
  variantIds?: Record<number, number>;
  prices?: Record<number, number>;
  badge?: string;
};

const products: Product[] = [
  { id: 1, name: "Oud Royal", subtitle: "Boisé · Ambré · Intense", category: "men", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 }, badge: "Best-seller" },
  { id: 2, name: "Rose Élégance", subtitle: "Floral · Musqué · Doux", category: "women", image: "https://images.unsplash.com/photo-1587017539504-67cf752f08b7?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 }, badge: "Coup de cœur" },
  { id: 3, name: "Ambre Sultan", subtitle: "Oriental · Épicé · Chaleureux", category: "oriental", image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 } },
  { id: 4, name: "Musk Blanc", subtitle: "Propre · Musqué · Subtil", category: "unisex", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 }, badge: "Nouveau" },
  { id: 5, name: "Bois Noir", subtitle: "Boisé · Fumé · Élégant", category: "men", image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 } },
  { id: 6, name: "Fleur de Nuit", subtitle: "Floral · Vanillé · Sensuel", category: "women", image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 } },
  { id: 7, name: " Oud Mystique", subtitle: "Oud · Safran · Ambre", category: "oriental", image: "https://images.unsplash.com/photo-1595535373192-fc8935bacd89?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 } },
  { id: 8, name: "Cèdre & Coton", subtitle: "Frais · Boisé · Mixte", category: "unisex", image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 } }
];

const copy = {
  ar: {
    announcement: "أناقة تدوم… وعطر يترك أثراً",
    nav: ["الرئيسية", "الرجال", "النساء", "العطور الشرقية", "للجنسين"],
    eyebrow: "فنّ العطر، ببساطة",
    heroTitle: "دع عطرك\nيحكي عنك.",
    heroText: "اكتشف عالماً من الروائح الراقية، اختيرت بعناية لترافق أجمل لحظاتك.",
    explore: "اكتشف المجموعة",
    collection: "تسوّق حسب المجموعة",
    collectionText: "لكل شخصية عطرها الخاص.",
    all: "جميع العطور", men: "عطور الرجال", women: "عطور النساء", oriental: "العطور الشرقية", unisex: "عطور للجنسين",
    featured: "اختياراتنا المميزة", featuredText: "روائح استثنائية، تفاصيل لا تُنسى.",
    add: "اطلب الآن", from: "ابتداءً من", dh: "درهم",
    size: "حجم القنينة", quantity: "الكمية", order: "تأكيد الطلب عبر واتساب",
    close: "إغلاق", thankTitle: "شكراً لثقتك بنا!", thankText: "سيتم فتح واتساب لإرسال طلبك. فريقنا سعيد بخدمتك وسيتواصل معك لتأكيد التفاصيل.",
    continue: "متابعة التسوق", note: "سيتم إرسال تفاصيل طلبك مباشرة إلى فريقنا عبر واتساب.",
    footer: "عطرك… بصمتك التي لا تُنسى.", contact: "للطلب والاستفسار", categories: "المجموعات", follow: "تابعنا",
    select: "اختر عطرك", ml: "مل", currency: "DH", menu: "القائمة", closeMenu: "إغلاق القائمة",
    orderMessage: "مرحباً، أود طلب هذا العطر:"
  },
  fr: {
    announcement: "L’élégance a son parfum. Trouvez le vôtre.",
    nav: ["Accueil", "Homme", "Femme", "Oriental", "Unisexe"],
    eyebrow: "L’art du parfum, tout simplement",
    heroTitle: "Votre parfum.\nVotre signature.",
    heroText: "Explorez une collection de fragrances raffinées, choisies pour sublimer chaque instant.",
    explore: "Découvrir la collection",
    collection: "Nos univers", collectionText: "À chaque personnalité, son parfum.",
    all: "Tous les parfums", men: "Pour lui", women: "Pour elle", oriental: "Parfums orientaux", unisex: "Unisexes",
    featured: "Nos coups de cœur", featuredText: "Des fragrances singulières, des souvenirs inoubliables.",
    add: "Commander", from: "À partir de", dh: "DH",
    size: "Contenance", quantity: "Quantité", order: "Commander sur WhatsApp",
    close: "Fermer", thankTitle: "Merci pour votre confiance !", thankText: "WhatsApp va s’ouvrir pour transmettre votre commande. Notre équipe vous contactera pour confirmer les détails.",
    continue: "Continuer mes achats", note: "Votre commande sera transmise directement à notre équipe sur WhatsApp.",
    footer: "Votre parfum, votre signature inoubliable.", contact: "Commande & renseignements", categories: "Collections", follow: "Suivez-nous",
    select: "Choisir votre parfum", ml: "ml", currency: "DH", menu: "Menu", closeMenu: "Fermer le menu",
    orderMessage: "Bonjour, je souhaite commander ce parfum :"
  }
};

const categoryKeys: Exclude<Category, "all">[] = ["men", "women", "oriental", "unisex"];
const categoryImages: Record<Exclude<Category, "all">, string> = {
  men: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1000&q=88",
  women: "https://images.unsplash.com/photo-1587017539504-67cf752f08b7?auto=format&fit=crop&w=1000&q=88",
  oriental: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1000&q=88",
  unisex: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1000&q=88"
};

export default function Storefront({ initialLocale }: { initialLocale: Locale }) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [category, setCategory] = useState<Category>("all");
  const [selected, setSelected] = useState<Product | null>(null);
  const [size, setSize] = useState(30);
  const [quantity, setQuantity] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [thankYou, setThankYou] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [dbProducts, setDbProducts] = useState<Product[] | null>(null);
  useEffect(() => { fetch("/api/products").then(r => r.ok ? r.json() : Promise.reject()).then(d => { if (d.products?.length) setDbProducts(d.products.map((p: any) => ({ id: Number(p.id), name: p.name, subtitle: p.subtitle || "", category: p.category, image: p.image || categoryImages.unisex, price: 40, prices: { 20: 24, 30: 40, 50: 49 }, variantIds: Object.fromEntries(p.variants.map((v: any) => [Number(v.size_ml), Number(v.id)])) }))); }).catch(() => {}); }, []);
  const t = copy[locale];
  const rtl = locale === "ar";
  const catalog = dbProducts || products;
  const visibleProducts = useMemo(() => category === "all" ? catalog : catalog.filter(p => p.category === category), [category, catalog]);
  const categoryTitle = (key: Category) => key === "all" ? t.all : t[key];

  function chooseCategory(key: Category) {
    setCategory(key);
    setMenuOpen(false);
    document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
  }

  async function sendOrder() {
    if (!selected) return;
    const variantId = selected.variantIds?.[size];
    let orderId: number | undefined;
    if (variantId) {
      const response = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ customer_name: customerName, phone: customerPhone, address: customerAddress, items: [{ variant_id: variantId, size_ml: size, quantity }] }) });
      const result = await response.json();
      if (!response.ok) { alert(result.error || "Impossible d’enregistrer la commande."); return; }
      orderId = result.order_id;
    }
    const message = [
      t.orderMessage,
      customerName ? `• Client: ${customerName}` : "",
      customerPhone ? `• Téléphone: ${customerPhone}` : "",
      customerAddress ? `• Adresse: ${customerAddress}` : "",
      orderId ? `• Commande #${orderId}` : "",
      `• ${rtl ? "المنتج" : "Produit"}: ${selected.name}`,
      `• ${t.size}: ${size}ml`,
      `• ${t.quantity}: ${quantity}`,
      `• ${rtl ? "الثمن التقريبي" : "Prix indicatif"}: ${(selected.prices?.[size] ?? 40) * quantity} DH`
    ].join("\n");
    window.open(`https://wa.me/212664838263?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setSelected(null);
    setThankYou(true);
  }

  return (
    <main dir={rtl ? "rtl" : "ltr"} className={rtl ? "store rtl" : "store"}>
      <div className="announcement">{t.announcement}</div>
      <header className="header">
        <button className="icon-button mobile-menu" aria-label={t.menu} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <a className="brand" href="#" aria-label="Riheti Parfum"><span className="brand-mark">R.</span><span>Riheti<small>MAISON DE PARFUM</small></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <button onClick={() => chooseCategory("all")}>{t.nav[0]}</button>
          <button onClick={() => chooseCategory("men")}>{t.nav[1]}</button>
          <button onClick={() => chooseCategory("women")}>{t.nav[2]}</button>
          <button onClick={() => chooseCategory("oriental")}>{t.nav[3]}</button>
          <button onClick={() => chooseCategory("unisex")}>{t.nav[4]}</button>
        </nav>
        <div className="header-actions">
          <button className="language" onClick={() => setLocale(locale === "ar" ? "fr" : "ar")}>{locale === "ar" ? "FR" : "عربي"}</button>
          <a className="bag-link" href="#collection"><ShoppingBag size={19} /><span>{rtl ? "اكتشف" : "Découvrir"}</span></a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-image" role="img" aria-label="Flacon de parfum de luxe sur un fond sombre" />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="eyebrow"><Sparkles size={15} /> {t.eyebrow}</span>
          <h1>{t.heroTitle.split("\n").map((line, i) => <span key={i}>{line}</span>)}</h1>
          <p>{t.heroText}</p>
          <button className="primary-button" onClick={() => document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" })}>{t.explore} {rtl ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}</button>
        </div>
        <div className="hero-caption"><span>01 / 04</span><span>EAU DE PARFUM — COLLECTION PRIVÉE</span></div>
      </section>

      <section className="category-section section-wrap">
        <div className="section-heading"><div><span className="kicker">01 — COLLECTIONS</span><h2>{t.collection}</h2><p>{t.collectionText}</p></div><button className="text-link" onClick={() => chooseCategory("all")}>{t.all} {rtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}</button></div>
        <div className="category-grid">
          {categoryKeys.map((key, i) => <button className="category-card" key={key} onClick={() => chooseCategory(key)}>
            <img src={categoryImages[key]} alt={categoryTitle(key)} loading="lazy" />
            <span className="category-number">0{i + 1}</span><span className="category-label">{categoryTitle(key)} <ArrowLeft size={17} /></span>
          </button>)}
        </div>
      </section>

      <section id="collection" className="products-section section-wrap">
        <div className="section-heading"><div><span className="kicker">02 — LA SÉLECTION RIHETI</span><h2>{t.featured}</h2><p>{t.featuredText}</p></div></div>
        <div className="filter-row">
          {(["all", ...categoryKeys] as Category[]).map(key => <button key={key} onClick={() => setCategory(key)} className={category === key ? "filter active" : "filter"}>{categoryTitle(key)}</button>)}
        </div>
        <div className="product-grid">
          {visibleProducts.map((product, i) => <article className="product-card" key={product.id}>
            <button className="product-photo" onClick={() => { setSelected(product); setSize(30); setQuantity(1); }} aria-label={t.select + " " + product.name}>
              <img src={product.image} alt={product.name} loading={i < 4 ? "eager" : "lazy"} />
              {product.badge && <span className="product-badge">{product.badge}</span>}
              <span className="quick-add"><Plus size={18} /></span>
            </button>
            <div className="product-info"><div><h3>{product.name}</h3><p>{product.subtitle}</p></div></div><div className="product-prices"><span>20ml <b>24 DH</b></span><span>30ml <b>40 DH</b></span><span>50ml <b>49 DH</b></span></div>
            <button className="product-order" onClick={() => { setSelected(product); setSize(30); setQuantity(1); }}>{t.add} {rtl ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}</button>
          </article>)}
        </div>
      </section>

      <section className="quote-section"><span className="kicker">L’ESSENCE DE RIHETI</span><p>« Le parfum est la forme la plus intense du souvenir. »</p><span className="quote-line" /></section>

      <footer className="footer">
        <div className="footer-main"><div className="footer-brand"><a className="brand brand-light" href="#"><span className="brand-mark">R.</span><span>Riheti<small>MAISON DE PARFUM</small></span></a><p>{t.footer}</p></div><div><h4>{t.categories}</h4>{categoryKeys.map(key => <button className="footer-link" key={key} onClick={() => chooseCategory(key)}>{categoryTitle(key)}</button>)}</div><div><h4>{t.contact}</h4><a className="footer-link" href="https://wa.me/212664838263" target="_blank" rel="noreferrer">WhatsApp · 0664838263</a><span className="footer-link">Maroc</span></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Riheti — MAISON DE PARFUM</span><span>CRAFTED WITH ELEGANCE</span></div>
      </footer>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><section className="order-modal" role="dialog" aria-modal="true" aria-label={t.select} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setSelected(null)} aria-label={t.close}><X /></button>
        <div className="modal-image"><img src={selected.image} alt={selected.name} /></div>
        <div className="modal-details"><span className="kicker">RIHETI — EAU DE PARFUM</span><h2>{selected.name}</h2><p>{selected.subtitle}</p>
          <div className="choice-block"><label>{rtl ? "الاسم الكامل" : "Nom complet"}</label><input required value={customerName} onChange={e=>setCustomerName(e.target.value)} className="customer-field" /></div>
          <div className="choice-block"><label>{rtl ? "رقم الهاتف" : "Téléphone"}</label><input required value={customerPhone} onChange={e=>setCustomerPhone(e.target.value)} className="customer-field" /></div>
          <div className="choice-block"><label>{rtl ? "عنوان التوصيل" : "Adresse de livraison"}</label><input value={customerAddress} onChange={e=>setCustomerAddress(e.target.value)} className="customer-field" /></div>
          <div className="choice-block"><label>{t.size}</label><div className="size-options">{[20, 30, 50].map(value => <button key={value} className={size === value ? "size-option selected" : "size-option"} onClick={() => setSize(value)}>{value} {t.ml}</button>)}</div></div>
          <div className="choice-block"><label>{t.quantity}</label><div className="quantity-control"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Minus"><Minus size={16} /></button><span>{quantity}</span><button onClick={() => setQuantity(Math.min(20, quantity + 1))} aria-label="Plus"><Plus size={16} /></button></div></div>
          <div className="modal-total"><span>{rtl ? "الثمن التقديري" : "Prix estimé"}</span><strong>{(selected.prices?.[size] ?? 40) * quantity} DH</strong></div>
          <button className="whatsapp-button" onClick={sendOrder}>{t.order} <ArrowLeft size={18} /></button>
          <small className="order-note">{t.note}</small>
        </div>
      </section></div>}

      {thankYou && <div className="modal-backdrop thank-backdrop" onClick={() => setThankYou(false)}><section className="thank-modal" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
        <span className="thank-icon"><Check size={30} /></span><span className="kicker">RIHETI — MAISON DE PARFUM</span><h2>{t.thankTitle}</h2><p>{t.thankText}</p><button className="primary-button dark-button" onClick={() => setThankYou(false)}>{t.continue}</button>
      </section></div>}
    </main>
  );
}