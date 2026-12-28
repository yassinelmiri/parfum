"use client";

import { useEffect, useMemo, useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Home, LayoutGrid, Menu, MessageCircle, Minus, Plus, ShoppingBag, Sparkles, Gift, X, Search, SlidersHorizontal } from "lucide-react";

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
  descriptionAr?: string;
  descriptionFr?: string;
  notesAr?: string;
  notesFr?: string;
  badge?: string;
  rating?: number;
  reviewCount?: number;
  soldCount?: number;
};

const products: Product[] = [
  { id: 1, name: "Oud Royal", subtitle: "Boisé · Ambré · Intense", category: "men", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 }, descriptionAr: "عطر رجالي بطابع شرقي عميق، يجمع دفء العود مع لمسة عنبرية أنيقة. اختيار مناسب لمن يحب الحضور القوي والروائح الفخمة في المساء والمناسبات.", descriptionFr: "Une signature boisée et ambrée au caractère affirmé. Une fragrance chaleureuse et élégante, idéale pour les soirées et les grandes occasions.", notesAr: "الطابع: عود دافئ · عنبر · أخشاب", notesFr: "Accords : oud chaleureux · ambre · bois", badge: "Best-seller" },
  { id: 2, name: "Rose Élégance", subtitle: "Floral · Musqué · Doux", category: "women", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 }, descriptionAr: "رائحة زهرية ناعمة تستحضر أناقة الورد، مع لمسة مسكية لطيفة تمنح إحساساً أنثوياً رقيقاً. مناسبة للاستعمال اليومي واللقاءات الهادئة.", descriptionFr: "Un accord floral délicat autour de la rose, adouci par une touche musquée. Féminin, élégant et facile à porter au quotidien.", notesAr: "الطابع: ورد · زهور ناعمة · مسك", notesFr: "Accords : rose · fleurs délicates · musc", badge: "Coup de cœur" },
  { id: 3, name: "Ambre Sultan", subtitle: "Oriental · Épicé · Chaleureux", category: "oriental", image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 }, descriptionAr: "دفء شرقي غني بلمسات التوابل والعنبر. عطر يمنح إحساساً بالفخامة والدفء، ويلائم الأجواء الباردة والسهرات.", descriptionFr: "Un sillage oriental chaleureux où les épices rencontrent l’ambre. Une fragrance enveloppante, parfaite pour les soirées et les journées fraîches.", notesAr: "الطابع: عنبر · توابل · دفء شرقي", notesFr: "Accords : ambre · épices · chaleur orientale" },
  { id: 4, name: "Musk Blanc", subtitle: "Propre · Musqué · Subtil", category: "unisex", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 }, descriptionAr: "رائحة نظيفة وهادئة بطابع مسكي ناعم، تمنح إحساساً بالانتعاش والنظافة دون مبالغة. اختيار يومي أنيق ومناسب للجنسين.", descriptionFr: "Une sensation de fraîcheur propre et douce, portée par un accord musqué subtil. Discret et élégant, idéal au quotidien et pour tous.", notesAr: "الطابع: مسك أبيض · نظافة · انتعاش", notesFr: "Accords : musc blanc · propre · frais", badge: "Nouveau" },
  { id: 5, name: "Bois Noir", subtitle: "Boisé · Fumé · Élégant", category: "men", image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 }, descriptionAr: "طابع خشبي عميق مع لمسة دخانية أنيقة. عطر لمن يفضل الروائح الهادئة والقوية في الوقت نفسه، مناسب للمساء والإطلالات الرسمية.", descriptionFr: "Un caractère boisé profond relevé d’une nuance fumée. Une fragrance sobre et sophistiquée, pensée pour les soirées et les styles élégants.", notesAr: "الطابع: أخشاب داكنة · لمسة دخانية · أناقة", notesFr: "Accords : bois sombres · nuance fumée · élégance" },
  { id: 6, name: "Fleur de Nuit", subtitle: "Floral · Vanillé · Sensuel", category: "women", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 }, descriptionAr: "مزيج زهري ناعم بلمسة فانيليا دافئة، يوازن بين الرقة والجاذبية. مناسب للمواعيد والسهرات ولمن يحب الروائح الحلوة المتوازنة.", descriptionFr: "Un accord floral délicat enveloppé d’une douceur vanillée. Sensuel sans être excessif, idéal pour les rendez-vous et les soirées.", notesAr: "الطابع: زهور · فانيليا · دفء ناعم", notesFr: "Accords : fleurs · vanille · douceur chaleureuse" },
  { id: 7, name: "Oud Mystique", subtitle: "Oud · Safran · Ambre", category: "oriental", image: "https://images.unsplash.com/photo-1595535373192-fc8935bacd89?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 }, descriptionAr: "نفحات شرقية مستوحاة من العود والزعفران والعنبر، بطابع غني وغامض يترك انطباعاً مميزاً. اختيار لمحبي العطور الشرقية الدافئة.", descriptionFr: "Une interprétation orientale autour d’accords de oud, de safran et d’ambre. Riche et mystérieuse, elle séduira les amateurs de sillages chaleureux.", notesAr: "الطابع: عود · زعفران · عنبر", notesFr: "Accords : oud · safran · ambre" },
  { id: 8, name: "Cèdre & Coton", subtitle: "Frais · Boisé · Mixte", category: "unisex", image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=900&q=88", price: 40, prices: { 20: 24, 30: 40, 50: 49 }, descriptionAr: "توازن بين انتعاش القطن ودفء خشب الأرز، برائحة نظيفة وخفيفة تناسب مختلف الأذواق والأوقات. عطر يومي للجنسين.", descriptionFr: "L’équilibre entre la fraîcheur du coton et la douceur boisée du cèdre. Un parfum mixte, léger et facile à porter en toute occasion.", notesAr: "الطابع: قطن منعش · أرز · أخشاب ناعمة", notesFr: "Accords : coton frais · cèdre · bois doux" },
];

const productStory = (name: string) => products.find(p => p.name.trim() === String(name || "").trim());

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
 , descriptionAr: "توازن بين انتعاش القطن ودفء خشب الأرز، برائحة نظيفة وخفيفة تناسب مختلف الأذواق والأوقات. عطر يومي للجنسين.", descriptionFr: "L’équilibre entre la fraîcheur du coton et la douceur boisée du cèdre. Un parfum mixte, léger et facile à porter en toute occasion.", notesAr: "الطابع: قطن منعش · أرز · أخشاب ناعمة", notesFr: "Accords : coton frais · cèdre · bois doux", },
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
  women: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1000&q=88",
  oriental: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1000&q=88",
  unisex: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1000&q=88"
};

export default function Storefront({ initialLocale, catalogOnly = false }: { initialLocale: Locale; catalogOnly?: boolean }) {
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
  const [productMetrics, setProductMetrics] = useState<Record<number, { rating: number; reviewCount: number; soldCount: number }>>({});
  const [heroIndex, setHeroIndex] = useState(0);
  const [promoOpen, setPromoOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [priceFilter, setPriceFilter] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [page, setPage] = useState(1);
  const [carouselSeed, setCarouselSeed] = useState(0);
  const [fragranceChoice, setFragranceChoice] = useState<"woody" | "floral" | "fresh" | "oriental">("woody");
  const [fragranceMood, setFragranceMood] = useState<"daily" | "evening">("daily");
  const [showFragranceResult, setShowFragranceResult] = useState(false);
  const [fragranceOpen, setFragranceOpen] = useState(false);
  const [fragranceStep, setFragranceStep] = useState(0);
  const [sprayBursts, setSprayBursts] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [customPerfumeOpen, setCustomPerfumeOpen] = useState(false);
  const [customBottle, setCustomBottle] = useState("classic");
  const [customSize, setCustomSize] = useState("50ml");
  const [customAlcohol, setCustomAlcohol] = useState("80%");
  const [customEssence, setCustomEssence] = useState("20%");
  const [customBrand, setCustomBrand] = useState("Dior — Sauvage");
  const [customFamily, setCustomFamily] = useState("boisé");
  const [customColor, setCustomColor] = useState("doré");
  const [customName, setCustomName] = useState("");

  const pageSize = 8;
  useEffect(() => { fetch("/api/products").then(r => r.ok ? r.json() : Promise.reject()).then(d => { if (d.products?.length) setDbProducts(d.products.map((p: any) => ({ id: Number(p.id), name: p.name, subtitle: p.subtitle || "", category: p.category, image: p.image || categoryImages.unisex, descriptionAr: p.description || productStory(p.name)?.descriptionAr || "", descriptionFr: p.description || productStory(p.name)?.descriptionFr || "", notesAr: productStory(p.name)?.notesAr || "", notesFr: productStory(p.name)?.notesFr || "", price: 40, prices: { 20: 24, 30: 40, 50: 49 }, variantIds: Object.fromEntries(p.variants.map((v: any) => [Number(v.size_ml), Number(v.id)])) }))); }).catch(() => {}); }, []);
  useEffect(() => { setCarouselSeed(Date.now()); }, []);
  useEffect(() => { if (catalogOnly) { const key = new URLSearchParams(window.location.search).get("category") as Category | null; if (key && ["all","men","women","oriental","unisex"].includes(key)) setCategory(key); } }, [catalogOnly]);
  useEffect(() => { fetch("/api/products/metrics").then(r => r.ok ? r.json() : Promise.reject()).then(d => { const next: Record<number, { rating: number; reviewCount: number; soldCount: number }> = {}; for (const m of d.metrics || []) next[Number(m.product_id)] = { rating: Number(m.rating || 0), reviewCount: Number(m.review_count || 0), soldCount: Number(m.sold_count || 0) }; setProductMetrics(next); }).catch(() => {}); }, []);
  useEffect(() => { const timer = window.setInterval(() => setHeroIndex(i => (i + 1) % 3), 6500); return () => window.clearInterval(timer); }, []);
  useEffect(() => { if (catalogOnly || window.localStorage.getItem("riheti-welcome-promo-seen") === "1") return; const timer = window.setTimeout(() => { setPromoOpen(true); window.localStorage.setItem("riheti-welcome-promo-seen", "1"); }, 900); return () => window.clearTimeout(timer); }, [catalogOnly]);
  const t = copy[locale];
  const heroSlides = [
    { product: products[0], title: locale === "ar" ? "فخامة العود\nبصمة لا تُنسى" : "L’intensité du oud", subtitle: locale === "ar" ? "دفء العود والعنبر… حضور يسبقك ويبقى بعدك." : "La chaleur du oud et de l’ambre. Une présence qui marque les esprits.", note: locale === "ar" ? "عود دافئ · عنبر · أخشاب" : "Oud chaleureux · Ambre · Bois" },
    { product: products[1], title: locale === "ar" ? "أناقة الورد\nفي كل لحظة" : "L’élégance en pétales", subtitle: locale === "ar" ? "نعومة الورد ولمسة المسك لأسلوب رقيق وأنيق." : "La délicatesse de la rose sublimée par un voile de musc.", note: locale === "ar" ? "ورد · زهور ناعمة · مسك" : "Rose · Fleurs délicates · Musc" },
    { product: products[2], title: locale === "ar" ? "سحر العنبر\nدفء يأسر الحواس" : "Le charme ambré", subtitle: locale === "ar" ? "نفحات شرقية وتوابل دافئة لعطر يلفت الانتباه." : "Des accords orientaux et épicés pour un sillage captivant.", note: locale === "ar" ? "عنبر · توابل · دفء شرقي" : "Ambre · Épices · Chaleur orientale" }
  ];
  const activeHero = heroSlides[heroIndex];
  const rtl = locale === "ar";
  const catalog = dbProducts || products;
  const visibleProducts = useMemo(() => {
    let list = category === "all" ? [...catalog] : catalog.filter(p => p.category === category);
    const q = searchTerm.trim().toLocaleLowerCase();
    if (q) list = list.filter(p => [p.name, p.subtitle, p.descriptionAr, p.descriptionFr].some(v => (v || "").toLocaleLowerCase().includes(q)));
    if (priceFilter === "under30") list = list.filter(p => (p.prices?.[20] ?? 24) < 30);
    if (priceFilter === "30to40") list = list.filter(p => (p.prices?.[30] ?? 40) <= 40);
    if (priceFilter === "over40") list = list.filter(p => (p.prices?.[50] ?? 49) > 40);
    if (sortBy === "price-asc") list.sort((a,b) => (a.prices?.[20] ?? 24) - (b.prices?.[20] ?? 24));
    if (sortBy === "price-desc") list.sort((a,b) => (b.prices?.[50] ?? 49) - (a.prices?.[50] ?? 49));
    if (sortBy === "rating") list.sort((a,b) => (productMetrics[b.id]?.rating || 0) - (productMetrics[a.id]?.rating || 0));
    if (sortBy === "popular") list.sort((a,b) => (productMetrics[b.id]?.soldCount || 0) - (productMetrics[a.id]?.soldCount || 0));
    return list;
  }, [category, catalog, searchTerm, priceFilter, sortBy, productMetrics]);
  const pageCount = Math.max(1, Math.ceil(visibleProducts.length / pageSize));
  const pagedProducts = visibleProducts.slice((page - 1) * pageSize, page * pageSize);
  const shuffledProducts = useMemo(() => {
    const shuffle = (offset: number) => {
      const list = [...catalog];
      let seed = (carouselSeed || 1) + offset;
      for (let i = list.length - 1; i > 0; i--) {
        seed = (seed * 9301 + 49297) % 233280;
        const j = Math.floor((seed / 233280) * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
      return list.slice(0, Math.min(6, list.length));
    };
    return { bestSellers: shuffle(17), bestRated: shuffle(73) };
  }, [catalog, carouselSeed]);
  const bestSellers = shuffledProducts.bestSellers;
  const bestRated = shuffledProducts.bestRated;
  const carouselProducts = (items: Product[], group: string) => items.map(product => <button className="mini-product" key={group + "-" + product.id} onClick={() => { setSelected(product); setSize(30); setQuantity(1); }}><img src={product.image} alt={product.name} loading="lazy" /><span><b>{product.name}</b><small>{product.subtitle}</small><strong>À partir de 24 DH</strong></span></button>);
  const categoryTitle = (key: Category) => key === "all" ? t.all : t[key];

  function triggerFragranceSpray(event: PointerEvent<HTMLElement>) {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setSprayBursts(current => [...current.slice(-7), { id, x: event.clientX, y: event.clientY }]);
    window.setTimeout(() => setSprayBursts(current => current.filter(item => item.id !== id)), 850);
  }

  function chooseCategory(key: Category) {
    setMenuOpen(false);
    if (!catalogOnly) {
      window.location.href = key === "all" ? "/products" : "/products?category=" + key;
      return;
    }
    setCategory(key);
    setPage(1);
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
    window.location.assign(`https://wa.me/212664838263?text=${encodeURIComponent(message)}`);
    setSelected(null);
    setThankYou(true);
  }

  return (
    <main dir={rtl ? "rtl" : "ltr"} className={rtl ? "store rtl" : "store"} onPointerDown={triggerFragranceSpray}>
      <div className="fragrance-spray-layer" aria-hidden="true">{sprayBursts.map(burst => <span className="fragrance-spray" key={burst.id} style={{ left: burst.x, top: burst.y }}><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></span>)}</div>
      <div className="announcement">{t.announcement}</div>
      <header className="header">
        <button className="icon-button mobile-menu" aria-label={t.menu} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <a className="brand" href="#" aria-label="Riheti Parfum"><span className="brand-mark">R.</span><span>Riheti<small>MAISON DE PARFUM</small></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <button onClick={() => window.location.href = "/"}>{t.nav[0]}</button>
          <button onClick={() => chooseCategory("men")}>{t.nav[1]}</button>
          <button onClick={() => chooseCategory("women")}>{t.nav[2]}</button>
          <button onClick={() => chooseCategory("oriental")}>{t.nav[3]}</button>
          <button onClick={() => chooseCategory("unisex")}>{t.nav[4]}</button>
        </nav>
        <div className="header-actions">
          <button className="language" onClick={() => setLocale(locale === "ar" ? "fr" : "ar")}>{locale === "ar" ? "FR" : "عربي"}</button>
          <a className="bag-link" href="/products"><ShoppingBag size={19} /><span>{rtl ? "اكتشف" : "Découvrir"}</span></a>
        </div>
      </header>

      {!catalogOnly && <section className="hero hero-slider" aria-label="Riheti parfum collection">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-stage">
          <div className="hero-bottle-wrap" key={activeHero.product.id}>
            <div className="hero-orbit" />
            <img className="hero-bottle" src={activeHero.product.image} alt={activeHero.product.name} onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85"; }} />
            <span className="hero-bottle-label">RIHETI</span>
          </div>
        </div>
        <div className="hero-content" key={heroIndex}>
          <span className="eyebrow"><Sparkles size={15} /> {activeHero.product.name} · {activeHero.note}</span>
          <h1>{activeHero.title.split("\n").map((line, i) => <span key={i}>{line}</span>)}</h1>
          <p>{activeHero.subtitle}</p>
          <button className="primary-button" onClick={() => { setSelected(activeHero.product); setSize(30); setQuantity(1); }}>{locale === "ar" ? "اكتشف العطر" : "Découvrir ce parfum"} {rtl ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}</button>
        </div>
        <div className="hero-controls">
          <button aria-label="Previous slide" onClick={() => setHeroIndex(i => (i + 2) % 3)}><ArrowLeft size={17}/></button>
          <div className="hero-dots">{heroSlides.map((slide,i)=><button key={slide.product.id} aria-label={`Slide ${i+1}`} aria-current={heroIndex===i ? "true" : undefined} className={heroIndex===i ? "active" : ""} onClick={()=>setHeroIndex(i)} />)}</div>
          <button aria-label="Next slide" onClick={() => setHeroIndex(i => (i + 1) % 3)}><ArrowRight size={17}/></button>
        </div>
        <div className="hero-caption"><span>0{heroIndex+1} / 03</span><span>EAU DE PARFUM — COLLECTION PRIVÉE</span></div>
      </section>}

      {!catalogOnly && <section className="category-section section-wrap">
        <div className="section-heading"><div><span className="kicker">01 — COLLECTIONS</span><h2>{t.collection}</h2><p>{t.collectionText}</p></div><button className="text-link" onClick={() => chooseCategory("all")}>{t.all} {rtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}</button></div>
        <div className="infinite-window category-window"><div className="category-track">
          <div className="marquee-group category-grid">{categoryKeys.map((key, i) => <button className="category-card" key={key + "-a"} onClick={() => chooseCategory(key)}>
            <img src={categoryImages[key]} alt={categoryTitle(key)} loading="lazy" onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1000&q=85"; }} />
            <span className="category-number">0{i + 1}</span><span className="category-label">{categoryTitle(key)} <ArrowLeft size={17} /></span>
          </button>)}</div>
        </div></div>
      </section>}

      {!catalogOnly && <section className="fragrance-finder section-wrap" id="fragrance-finder">
        <div className="finder-intro">
          <span className="kicker">RIHETI — FRAGRANCE FINDER</span>
          <h2>{rtl ? "اكتشف العطر اللي كيشبه ليك" : "Trouvez le parfum qui vous ressemble"}</h2>
          <p>{rtl ? "جاوب على جوج أسئلة قصيرة واكتشف العطر الأقرب لذوقك." : "Répondez à deux petites questions et découvrez le parfum fait pour vous."}</p>
          <button className="primary-button finder-start" type="button" onClick={() => { setFragranceStep(0); setShowFragranceResult(false); setFragranceOpen(true); }}>
            <Sparkles size={17}/>{rtl ? "ابدأ الاكتشاف" : "Commencer"}
            {rtl ? <ArrowLeft size={17}/> : <ArrowRight size={17}/>}
          </button>
        </div>
        <div className="finder-visual" aria-hidden="true">
          <div className="finder-visual-glow"></div>
          <img src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=88" alt="" />
          <span>RIHETI</span>
        </div>
      </section>}
      {!catalogOnly && fragranceOpen && <div className="finder-modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setFragranceOpen(false); }}>
        <section className="finder-modal" role="dialog" aria-modal="true" aria-labelledby="finder-modal-title">
          <button className="finder-modal-close" type="button" aria-label={rtl ? "إغلاق" : "Fermer"} onClick={() => setFragranceOpen(false)}><X size={20}/></button>
          <div className="finder-modal-head"><span className="kicker">RIHETI — FRAGRANCE FINDER</span><div className="finder-progress"><i style={{width: fragranceStep === 0 ? "33.33%" : fragranceStep === 1 ? "66.66%" : "100%"}} /></div><small>{fragranceStep === 2 ? (rtl ? "النتيجة" : "Résultat") : (rtl ? `السؤال ${fragranceStep + 1} من 2` : `Question ${fragranceStep + 1} sur 2`)}</small></div>
          {fragranceStep === 0 && <div className="finder-modal-content">
            <span className="finder-question-number">01</span><h2 id="finder-modal-title">{rtl ? "شنو نوع الرائحة اللي كتعجبك؟" : "Quel univers olfactif préférez-vous ?"}</h2><p>{rtl ? "اختار العائلة العطرية الأقرب لذوقك." : "Choisissez la famille olfactive qui vous attire."}</p>
            <div className="finder-modal-options">
              {([{key:"woody",ar:"خشبية ودافئة",fr:"Boisé & chaleureux"},{key:"floral",ar:"زهرية وناعمة",fr:"Floral & délicat"},{key:"fresh",ar:"منعشة ونظيفة",fr:"Frais & propre"},{key:"oriental",ar:"شرقية وغنية",fr:"Oriental & intense"}] as const).map(option=><button type="button" key={option.key} className={fragranceChoice===option.key?"finder-modal-option selected":"finder-modal-option"} onClick={()=>setFragranceChoice(option.key)}>{rtl?option.ar:option.fr}<span>{fragranceChoice===option.key ? "✓" : "+"}</span></button>)}
            </div>
          </div>}
          {fragranceStep === 1 && <div className="finder-modal-content">
            <span className="finder-question-number">02</span><h2 id="finder-modal-title">{rtl ? "فين غادي تستعمل العطر غالباً؟" : "À quelle occasion porterez-vous ce parfum ?"}</h2><p>{rtl ? "حدد الأجواء اللي باغي العطر يرافقك فيها." : "Choisissez le moment où vous le porterez le plus."}</p>
            <div className="finder-modal-options">
              <button type="button" className={fragranceMood==="daily"?"finder-modal-option selected":"finder-modal-option"} onClick={()=>setFragranceMood("daily")}>{rtl?"كل يوم":"Au quotidien"}<span>{fragranceMood==="daily"?"✓":"+"}</span></button>
              <button type="button" className={fragranceMood==="evening"?"finder-modal-option selected":"finder-modal-option"} onClick={()=>setFragranceMood("evening")}>{rtl?"السهرات والمناسبات":"Soirées & occasions"}<span>{fragranceMood==="evening"?"✓":"+"}</span></button>
            </div>
          </div>}
          {fragranceStep === 2 && <div className="finder-modal-content finder-modal-result">
            <span className="finder-question-number"><Sparkles size={20}/></span><h2 id="finder-modal-title">{rtl ? "لقينا ليك العطر المناسب!" : "Voici votre sélection Riheti !"}</h2><p>{rtl ? "اقتراحات مختارة حسب ذوقك والمناسبة اللي اخترتي." : "Deux suggestions selon vos préférences et l’occasion choisie."}</p>
            <div className="finder-result-products">{(fragranceChoice==="woody"?[products[0],products[4]]:fragranceChoice==="floral"?[products[1],products[5]]:fragranceChoice==="fresh"?[products[3],products[7]]:[products[2],products[6]]).map(product=><button type="button" className="finder-product" key={product.id} onClick={()=>{setSelected(product);setSize(30);setQuantity(1);setFragranceOpen(false);}}><img src={product.image} alt={product.name}/><span><b>{product.name}</b><small>{product.subtitle}</small><strong>{rtl?"ابتداءً من 24 درهم":"À partir de 24 DH"}</strong></span><ArrowLeft size={17}/></button>)}</div>
          </div>}
          <div className="finder-modal-actions">
            {fragranceStep > 0 && <button type="button" className="finder-back" onClick={()=>setFragranceStep(step=>step-1)}>{rtl ? "السابق" : "Précédent"}</button>}
            {fragranceStep < 2 ? <button type="button" className="primary-button finder-next" onClick={()=>setFragranceStep(step=>step+1)}>{rtl ? "التالي" : "Suivant"}<ArrowRight size={17}/></button> : <button type="button" className="primary-button finder-next" onClick={()=>setFragranceOpen(false)}>{rtl ? "إنهاء" : "Terminer"}<Check size={17}/></button>}
          </div>
        </section>
      </div>}
      {!catalogOnly && <section className="home-rails section-wrap">
        <div className="section-heading"><div><span className="kicker">02 — RIHETI FAVORITES</span><h2>{rtl ? "الأكثر مبيعاً" : "Les plus vendus"}</h2><p>{rtl ? "اختيارات يفضلها عشاق Riheti." : "Les parfums les plus commandés."}</p></div></div>
        <div className="infinite-window product-rail-window"><div className="infinite-track product-rail-track"><div className="marquee-group product-rail-group">{carouselProducts(bestSellers, "sales")}</div></div></div>
        <div className="section-heading rated-heading"><div><span className="kicker">03 — LES MIEUX NOTÉS</span><h2>{rtl ? "الأعلى تقييماً" : "Les mieux notés"}</h2><p>{rtl ? "حسب تقييمات الزبناء المنشورة." : "Selon les avis clients publiés."}</p></div></div>
        <div className="infinite-window product-rail-window"><div className="infinite-track product-rail-track"><div className="marquee-group product-rail-group">{carouselProducts(bestRated, "rated")}</div></div></div>
        <section className="custom-perfume-promo" aria-labelledby="custom-perfume-title">
          <div className="custom-perfume-copy"><span className="kicker">RIHETI — CRÉATION SUR MESURE</span><h2 id="custom-perfume-title">{rtl ? "قاد ريحتك كيف بغيتي" : "Créez un parfum à votre image"}</h2><p>{rtl ? "اختار عطرك المرجعي، القنينة والتركيز… ونحضّرو ليك تركيبة مستوحاة من ذوقك." : "Choisissez un parfum de référence, votre flacon et votre concentration. Nous créons une interprétation proche de votre style."}</p><button type="button" className="custom-perfume-cta" onClick={() => setCustomPerfumeOpen(true)}>{rtl ? "ابدأ تصميم عطرك" : "Personnaliser mon parfum"} <Sparkles size={17}/></button></div>
          <div className="custom-perfume-preview" aria-hidden="true"><div className={`custom-bottle custom-bottle-${customBottle}`}><span className="custom-bottle-cap"/><span className="custom-bottle-neck"/><span className="custom-bottle-glass"><i/><b>R.</b><small>RIHETI</small></span></div><span className="custom-preview-caption">{rtl ? "عطرك… بتوقيعك" : "Votre signature olfactive"}</span></div>
        </section>
      </section>}
      {catalogOnly && <div className="catalog-page-intro section-wrap"><span className="kicker">RIHETI — BOUTIQUE</span><h1>{rtl ? "جميع العطور" : "Tous nos parfums"}</h1><p>{rtl ? "اكتشف المجموعة كاملة، وابحث عن العطر المناسب لك." : "Explorez toute la collection et trouvez votre signature."}</p></div>}
      {catalogOnly && <section id="collection" className="products-section section-wrap">
        <div className="section-heading"><div><span className="kicker">04 — LA COLLECTION COMPLÈTE</span><h2>{rtl ? "جميع العطور" : "Tous les parfums"}</h2><p>{rtl ? "اكتشف المجموعة كاملة واختر عطرك المفضل." : "Toute la collection Riheti, réunie au même endroit."}</p></div></div>
        <div className="catalog-tools">
          <label className="catalog-search"><Search size={18}/><input value={searchTerm} onChange={e => {setSearchTerm(e.target.value);setPage(1);}} placeholder={rtl ? "ابحث عن عطر..." : "Rechercher un parfum..."} /></label>
          <label className="catalog-select"><SlidersHorizontal size={16}/><select value={priceFilter} onChange={e => {setPriceFilter(e.target.value);setPage(1);}}><option value="all">{rtl ? "كل الأسعار" : "Tous les prix"}</option><option value="under30">{rtl ? "أقل من 30 درهم" : "Moins de 30 DH"}</option><option value="30to40">30–40 DH</option><option value="over40">{rtl ? "أكثر من 40 درهم" : "Plus de 40 DH"}</option></select></label>
          <label className="catalog-select"><select value={sortBy} onChange={e => {setSortBy(e.target.value);setPage(1);}}><option value="featured">{rtl ? "ترتيب مقترح" : "Tri recommandé"}</option><option value="popular">{rtl ? "الأكثر مبيعاً" : "Meilleures ventes"}</option><option value="rating">{rtl ? "الأعلى تقييماً" : "Meilleures notes"}</option><option value="price-asc">{rtl ? "الثمن: من الأقل" : "Prix croissant"}</option><option value="price-desc">{rtl ? "الثمن: من الأعلى" : "Prix décroissant"}</option></select></label>
        </div>
        <div className="filter-row">
          {(["all", ...categoryKeys] as Category[]).map(key => <button key={key} onClick={() => {setCategory(key);setPage(1);}} className={category === key ? "filter active" : "filter"}>{categoryTitle(key)}</button>)}
        </div>
        <div className="product-grid">
          {pagedProducts.map((product, i) => <article className="product-card" key={product.id}>
            <button className="product-photo" onClick={() => { setSelected(product); setSize(30); setQuantity(1); }} aria-label={t.select + " " + product.name}>
              <img src={product.image} alt={product.name} loading={i < 4 ? "eager" : "lazy"} onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85"; }} />
              {product.badge && <span className="product-badge">{product.badge}</span>}
              <span className="quick-add"><Plus size={18} /></span>
            </button>
            <div className="product-info"><div><h3>{product.name}</h3><p>{product.subtitle}</p><p className="product-teaser">{rtl ? product.descriptionAr : product.descriptionFr}</p></div></div><div className="product-prices"><span>20ml <b>24 DH</b></span><span>30ml <b>40 DH</b></span><span>50ml <b>49 DH</b></span></div>
            <button className="product-order" onClick={() => { setSelected(product); setSize(30); setQuantity(1); }}>{t.add} {rtl ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}</button>
          </article>)}
          {!pagedProducts.length && <p className="no-products">{rtl ? "لم يتم العثور على عطور مطابقة." : "Aucun parfum ne correspond à votre recherche."}</p>}
        </div>
        {pageCount > 1 && <div className="pagination"><button disabled={page===1} onClick={()=>setPage(p=>Math.max(1,p-1))} aria-label="Previous page"><ArrowLeft size={17}/></button><span>{page} / {pageCount}</span><button disabled={page===pageCount} onClick={()=>setPage(p=>Math.min(pageCount,p+1))} aria-label="Next page"><ArrowRight size={17}/></button></div>}
      </section>}
      {!catalogOnly && <section className="testimonials section-wrap"><div className="section-heading"><div><span className="kicker">05 — PAROLES DE CLIENTS</span><h2>{rtl ? "تجارب محبي Riheti" : "Ils parlent de Riheti"}</h2><p>{rtl ? "أمثلة توضيحية للتصميم، وليست تقييمات زبناء حقيقية." : "Exemples de présentation — pas encore des avis clients vérifiés."}</p></div></div><div className="testimonial-grid">
        {[
          {name:"سلمى",city:"Casablanca",text:"عجبني التغليف والرائحة ديال الورد، والتواصل كان سهل.",photo:"https://images.unsplash.com/photo-1490260987374-65400b817347?auto=format&fit=crop&w=240&q=85"},
          {name:"ياسين",city:"Maroc",text:"رائحة زوينة وثمن مناسب، تجربة شراء بسيطة.",photo:"https://images.unsplash.com/photo-1672685667592-0392f458f46f?auto=format&fit=crop&w=240&q=85"},
          {name:"مريم",city:"Casablanca",text:"عجبني اختيار العطور الشرقية، والتوصيل كان واضح.",photo:"https://images.unsplash.com/photo-1754774674834-d3fde3387e4d?auto=format&fit=crop&w=240&q=85"}
        ].map((review,i)=><article className="testimonial-card" key={review.city + i}><div className="testimonial-top"><img className="testimonial-photo" src={review.photo} alt="" loading="lazy"/><div><b>{review.name}</b><small>{review.city}</small></div><span className="sample-tag">{rtl ? "صورة توضيحية" : "Photo illustrative"}</span></div><div className="stars">★★★★★</div><p>{review.text}</p></article>)}
      </div></section>}
      {!catalogOnly && <section className="quote-section"><span className="kicker">L’ESSENCE DE RIHETI</span><p>« Le parfum est la forme la plus intense du souvenir. »</p><span className="quote-line" /></section>}

      <a className="whatsapp-float" href="https://wa.me/212664838263" target="_blank" rel="noreferrer" aria-label="Contact Riheti sur WhatsApp"><MessageCircle size={25} /><span>WhatsApp</span></a>
      <nav className="mobile-app-nav" aria-label={rtl ? "التنقل الرئيسي" : "Navigation principale"}>
        <button onClick={() => window.location.href = "/"}><Home size={20} /><span>{rtl ? "الرئيسية" : "Accueil"}</span></button>
        <button onClick={() => chooseCategory("all")}><LayoutGrid size={20} /><span>{rtl ? "المجموعات" : "Collections"}</span></button>
        <a href="https://wa.me/212664838263" target="_blank" rel="noreferrer"><MessageCircle size={20} /><span>WhatsApp</span></a>
        <button onClick={() => window.location.href = "/products"}><ShoppingBag size={20} /><span>{rtl ? "تسوّق" : "Boutique"}</span></button>
      </nav>
      <footer className="footer">
        <div className="footer-main"><div className="footer-brand"><a className="brand brand-light" href="#"><span className="brand-mark">R.</span><span>Riheti<small>MAISON DE PARFUM</small></span></a><p>{t.footer}</p></div><div><h4>{t.categories}</h4>{categoryKeys.map(key => <button className="footer-link" key={key} onClick={() => chooseCategory(key)}>{categoryTitle(key)}</button>)}</div><div><h4>{t.contact}</h4><a className="footer-link" href="https://wa.me/212664838263" target="_blank" rel="noreferrer">WhatsApp · 0664838263</a><span className="footer-link">Maroc</span></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Riheti — MAISON DE PARFUM</span><span>CRAFTED WITH ELEGANCE</span></div>
      </footer>

      {promoOpen && <div className="modal-backdrop promo-backdrop" onClick={() => setPromoOpen(false)}><section className="promo-modal" role="dialog" aria-modal="true" aria-labelledby="promo-title" onClick={e => e.stopPropagation()}>
        <button className="promo-close" onClick={() => setPromoOpen(false)} aria-label={rtl ? "إغلاق" : "Fermer"}><X size={20} /></button>
        <div className="promo-gift"><Gift size={32} strokeWidth={1.5} /></div>
        <span className="kicker">RIHETI — OFFRE DE BIENVENUE</span>
        <h2 id="promo-title">{rtl ? "هدية خاصة بك!" : "Une surprise vous attend !"}</h2>
        <p className="promo-lead">{rtl ? "اشترِ 3 عطور واحصل على العطر الرابع مجاناً" : "Achetez 3 parfums et recevez le 4ème gratuitement"}</p>
        <p className="promo-caption">{rtl ? "اكتشف مجموعتنا واختر عطورك المفضلة." : "Découvrez notre collection et choisissez vos parfums préférés."}</p>
        <button className="primary-button promo-cta" onClick={() => { setPromoOpen(false); window.location.href = "/products"; }}>{rtl ? "اكتشف العطور" : "Découvrir les parfums"} {rtl ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}</button>
        <button className="promo-dismiss" onClick={() => setPromoOpen(false)}>{rtl ? "ربما لاحقاً" : "Peut-être plus tard"}</button>
      </section></div>}

      {customPerfumeOpen && <div className="modal-backdrop custom-perfume-backdrop" onClick={() => setCustomPerfumeOpen(false)}><section className="custom-perfume-modal" role="dialog" aria-modal="true" aria-labelledby="custom-modal-title" onClick={e => e.stopPropagation()}>
        <button type="button" className="custom-modal-close" onClick={() => setCustomPerfumeOpen(false)} aria-label={t.close}><X size={21}/></button>
        <div className="custom-modal-head"><span className="kicker">RIHETI — SUR MESURE</span><h2 id="custom-modal-title">{rtl ? "صمّم عطرك الخاص" : "Composez votre parfum"}</h2><p>{rtl ? "اختياراتك كتعاوننا نصايبو ليك رائحة قريبة من ذوقك." : "Vos choix nous aident à créer une interprétation adaptée à vos goûts."}</p></div>
        <div className="custom-modal-layout"><div className="custom-live-preview"><div className={`custom-bottle custom-bottle-${customBottle}`}><span className="custom-bottle-cap"/><span className="custom-bottle-neck"/><span className="custom-bottle-glass"><i/><b>R.</b><small>{customName.trim() || "RIHETI"}</small></span></div><strong>{customBrand}</strong><small>{customSize} · {customEssence} {rtl ? "روح عطر" : "essence"}</small></div>
        <div className="custom-options">
          <div className="custom-choice"><label>{rtl ? "1. اختار شكل القنينة" : "1. Choisissez le flacon"}</label><div className="custom-choice-grid">{[{v:"classic",l:rtl?"كلاسيكية":"Classique"},{v:"square",l:rtl?"مربعة":"Carré"},{v:"round",l:rtl?"دائرية":"Arrondi"}].map(x=><button type="button" key={x.v} className={customBottle===x.v?"active":""} onClick={()=>setCustomBottle(x.v)}>{x.l}</button>)}</div></div>
          <div className="custom-choice"><label>{rtl ? "2. حجم القنينة" : "2. Contenance"}</label><div className="custom-choice-grid">{["30ml","50ml","100ml"].map(v=><button type="button" key={v} className={customSize===v?"active":""} onClick={()=>setCustomSize(v)}>{v}</button>)}</div></div>
          <div className="custom-choice"><label>{rtl ? "3. نسبة الكحول" : "3. Taux d’alcool souhaité"}</label><select value={customAlcohol} onChange={e=>setCustomAlcohol(e.target.value)}><option>70%</option><option>75%</option><option>80%</option><option>85%</option><option>90%</option></select></div>
          <div className="custom-choice"><label>{rtl ? "4. تركيز روح العطر" : "4. Concentration en essence"}</label><div className="custom-choice-grid">{["15%","20%","25%","30%"].map(v=><button type="button" key={v} className={customEssence===v?"active":""} onClick={()=>setCustomEssence(v)}>{v}</button>)}</div></div>
          <div className="custom-choice"><label>{rtl ? "5. العطر المعروف اللي بغيتي رائحة قريبة منو" : "5. Parfum de référence — inspiration"}</label><select value={customBrand} onChange={e=>setCustomBrand(e.target.value)}>{["Dior — Sauvage","Chanel — Bleu de Chanel","Chanel — Coco Mademoiselle","Yves Saint Laurent — Libre","Yves Saint Laurent — Y","Giorgio Armani — Acqua di Giò","Lancôme — La Vie Est Belle","Jean Paul Gaultier — Le Male","Tom Ford — Oud Wood","Autre (à préciser)"].map(v=><option key={v}>{v}</option>)}</select><small className="custom-disclaimer">{rtl ? "العطر المقترح مستوحى من الطابع والرائحة فقط، وليس منتجاً أصلياً أو تابعاً للماركة." : "Création inspirée du style olfactif uniquement, sans affiliation ni authenticité de la marque citée."}</small></div>
          <div className="custom-choice"><label>{rtl ? "6. العائلة العطرية" : "6. Famille olfactive"}</label><div className="custom-choice-grid">{[{v:"boisé",l:rtl?"خشبي":"Boisé"},{v:"floral",l:rtl?"زهري":"Floral"},{v:"oriental",l:rtl?"شرقي":"Oriental"},{v:"frais",l:rtl?"منعش":"Frais"},{v:"sucré",l:rtl?"حلو":"Gourmand"}].map(x=><button type="button" key={x.v} className={customFamily===x.v?"active":""} onClick={()=>setCustomFamily(x.v)}>{x.l}</button>)}</div></div>
          <div className="custom-choice"><label>{rtl ? "7. لون التفاصيل" : "7. Finition"}</label><div className="custom-choice-grid">{[{v:"doré",l:rtl?"ذهبي":"Doré"},{v:"argenté",l:rtl?"فضي":"Argenté"},{v:"noir",l:rtl?"أسود":"Noir"}].map(x=><button type="button" key={x.v} className={customColor===x.v?"active":""} onClick={()=>setCustomColor(x.v)}>{x.l}</button>)}</div></div>
          <div className="custom-choice"><label>{rtl ? "اسم اختياري على القنينة" : "Nom à inscrire (facultatif)"}</label><input maxLength={24} value={customName} onChange={e=>setCustomName(e.target.value)} placeholder={rtl ? "مثلاً: Yassine" : "Ex. : votre prénom"}/></div>
          <button type="button" className="custom-send-button" onClick={()=>{const message=[rtl?"السلام عليكم، بغيت نصايب عطر خاص بيا:":"Bonjour, je souhaite créer un parfum personnalisé :",`• Flacon: ${customBottle}`,`• Contenance: ${customSize}`,`• Alcool souhaité: ${customAlcohol}`,`• Essence: ${customEssence}`,`• Inspiration: ${customBrand}`,`• Famille: ${customFamily}`,`• Finition: ${customColor}`,customName?`• Nom sur flacon: ${customName}`:"",rtl?"المرجو تأكيد الثمن وإمكانية التحضير.":"Merci de confirmer le prix et la faisabilité."].filter(Boolean).join("\n");window.location.assign(`https://wa.me/212664838263?text=${encodeURIComponent(message)}`);}}><MessageCircle size={19}/>{rtl ? "أرسل اختياراتي عبر واتساب" : "Envoyer ma création sur WhatsApp"}</button>
        </div></div>
      </section></div>}
      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><section className="order-modal" role="dialog" aria-modal="true" aria-label={t.select} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setSelected(null)} aria-label={t.close}><X /></button>
        <div className="modal-image"><img src={selected.image} alt={selected.name} onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85"; }} /></div>
        <div className="modal-details"><span className="kicker">RIHETI — EAU DE PARFUM</span><h2>{selected.name}</h2><p>{selected.subtitle}</p><div className="product-story"><p>{rtl ? selected.descriptionAr : selected.descriptionFr}</p><div className="product-notes"><b>{rtl ? "الطابع العطري" : "Univers olfactif"}</b><span>{rtl ? selected.notesAr : selected.notesFr}</span></div></div>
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