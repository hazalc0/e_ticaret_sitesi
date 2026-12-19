"use client";

import { useEffect, useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  category: "Kadın" | "Erkek" | "Aksesuar";
  price: number;
  oldPrice?: number;
  image: string;
  badge?: string;
  description: string;
  colors: string[];
};

type CartItem = Product & { quantity: number; size: string; color: string };

const products: Product[] = [
  { id: 1, name: "Belden Kesimli Saten Elbise", category: "Kadın", price: 2490, oldPrice: 2890, image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85", badge: "-14%", description: "Akşamların seçkin dokusu için tasarlanmış, belden oturan modern saten elbise.", colors: ["#252525", "#d8b69c", "#7a3033"] },
  { id: 2, name: "Relax Fit Keten Gömlek", category: "Erkek", price: 1890, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85", badge: "Yeni", description: "Nefes alan keten dokusu ve rahat kesimiyle günlük gardrobun vazgeçilmezi.", colors: ["#eee9df", "#9ca6a1", "#9b7e63"] },
  { id: 3, name: "Oversize Bej Blazer", category: "Kadın", price: 3290, image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85", description: "Güçlü omuz çizgisi ve yumuşak dokulu kumaşıyla çağdaş blazer.", colors: ["#c9b79e", "#262626"] },
  { id: 4, name: "Premium Suni Deri Ceket", category: "Erkek", price: 3790, oldPrice: 4190, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85", badge: "Çok Satan", description: "Şık çizgilerle yeniden yorumlanan, rüzgar kesen premium ceket.", colors: ["#1d1d1d", "#5b4638"] },
  { id: 5, name: "Katlı Midi Etek", category: "Kadın", price: 2190, image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=900&q=85", description: "Akıcı katlı yapısı ve yüksek bel detayıyla zarif bir siluet.", colors: ["#242424", "#d5c4a8"] },
  { id: 6, name: "Taşlanmış Straight Jean", category: "Erkek", price: 1990, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85", description: "Günlük kullanım için ideal, orta mavi tonunda straight jean.", colors: ["#4d6680", "#222b31"] },
  { id: 7, name: "Kapitone Omuz Çantası", category: "Aksesuar", price: 2790, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85", badge: "Yeni", description: "Sade metal detaylar ve kapitone yüzeyiyle gündüz-den akşam çantası.", colors: ["#1d1d1d", "#d1b89a"] },
  { id: 8, name: "Kaşmir Dokulu Triko", category: "Kadın", price: 2390, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=85", description: "Yumuşak dokusu ve gevşek triko örgüsüyle sıcak sezon stili.", colors: ["#b5a28a", "#dcd6ca", "#303030"] },
];

function Icon({ name, size = 20 }: { name: "search" | "heart" | "bag" | "menu" | "close" | "plus" | "minus" | "trash" | "arrow" | "truck" | "shield" | "return" | "instagram"; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    search: <><circle cx="11" cy="11" r="6"/><path d="m20 20-4.6-4.6"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
    bag: <><path d="M6 8h12l1 13H5L6 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    minus: <path d="M5 12h14"/>,
    trash: <><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
    truck: <><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    return: <><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 6 6v3"/></>,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5" fill="currentColor"/></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

export default function Home() {
  const [category, setCategory] = useState("Tümü");
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selected, setSelected] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("");

  useEffect(() => {
    const savedCart = localStorage.getItem("novara-cart");
    const savedFavorites = localStorage.getItem("novara-favorites");
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
  }, []);

  useEffect(() => {
    localStorage.setItem("novara-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("novara-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) =>
      (category === "Tümü" || product.category === category) &&
      product.name.toLocaleLowerCase("tr").includes(query.toLocaleLowerCase("tr"))
    );
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [category, query, sort]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const toggleFavorite = (id: number) => {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    notify(favorites.includes(id) ? "Favorilerden çıkarıldı" : "Favorilere eklendi");
  };

  const openProduct = (product: Product) => {
    setSelected(product);
    setSelectedColor(product.colors[0]);
    setSize("M");
    setQuantity(1);
  };

  const addToCart = (product: Product, sizeValue = "M", quantityValue = 1, colorValue?: string) => {
    const itemColor = colorValue || product.colors[0];
    setCart((current) => {
      const match = current.find((item) => item.id === product.id && item.size === sizeValue && item.color === itemColor);
      if (match) return current.map((item) => item === match ? { ...item, quantity: item.quantity + quantityValue } : item);
      return [...current, { ...product, quantity: quantityValue, size: sizeValue, color: itemColor }];
    });
    notify(`${product.name} sepete eklendi`);
  };

  const updateQuantity = (index: number, amount: number) => {
    setCart((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
  };

  return (
    <main>
      <div className="announcement">Yeni Sezona Özel %20 İndirim <span>—</span> <button>Alışverişe Başla</button></div>
      <header className="header">
        <button className="icon-button mobile-menu" aria-label="Menüyü aç" onClick={() => setMenuOpen(true)}><Icon name="menu" /></button>
        <a className="logo" href="#">NOVARA</a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Ana navigasyon">
          <button className="nav-close" aria-label="Menüyü kapat" onClick={() => setMenuOpen(false)}><Icon name="close" /></button>
          {["Ana Sayfa", "Kadın", "Erkek", "Yeni Gelenler", "İndirimler"].map((item) => (
            <button key={item} onClick={() => { setCategory(item === "Kadın" ? "Kadın" : item === "Erkek" ? "Erkek" : "Tümü"); setMenuOpen(false); document.querySelector("#urunler")?.scrollIntoView({ behavior: "smooth" }); }}>{item}</button>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Ara" onClick={() => setSearchOpen(true)}><Icon name="search" /></button>
          <button className="icon-button desktop-favorite" aria-label="Favoriler" onClick={() => { setCategory("Tümü"); setQuery(""); document.querySelector("#urunler")?.scrollIntoView({ behavior: "smooth" }); }}><Icon name="heart" />{favorites.length > 0 && <span className="count favorite-count">{favorites.length}</span>}</button>
          <button className="icon-button" aria-label="Sepet" onClick={() => setCartOpen(true)}><Icon name="bag" />{cartCount > 0 && <span className="count">{cartCount}</span>}</button>
        </div>
      </header>

      {searchOpen && (
        <div className="search-overlay">
          <button className="search-close" aria-label="Aramayı kapat" onClick={() => setSearchOpen(false)}><Icon name="close" size={26} /></button>
          <div className="search-box">
            <label htmlFor="search">Ne arıyorsunuz?</label>
            <div><Icon name="search" size={24}/><input id="search" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ürün, kategori veya stil ara" /></div>
            <button onClick={() => { setSearchOpen(false); document.querySelector("#urunler")?.scrollIntoView({ behavior: "smooth" }); }}>Sonuçları Göster</button>
          </div>
        </div>
      )}

      <section className="hero">
        <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=90" alt="Yeni sezon moda koleksiyonu" />
        <div className="hero-content">
          <p>SONBAHAR / KIŞ 2026</p>
          <h1>Tarzını<br/>Yeniden Keşfet.</h1>
          <button className="primary-button" onClick={() => document.querySelector("#urunler")?.scrollIntoView({ behavior: "smooth" })}>Alışverişe Başla <Icon name="arrow" /></button>
        </div>
      </section>

      <section className="collection-intro">
        <p className="eyebrow">YENİ SEZON</p>
        <h2>Karakterini yansıtan,<br/>zamansız parçalar.</h2>
        <a href="#urunler">Yeni Koleksiyonu Keşfet <Icon name="arrow" /></a>
      </section>

      <section className="collections">
        <article className="collection-card tall">
          <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85" alt="Kadın koleksiyonu" />
          <div><p>Yeni Gelenler</p><h3>Kadın Koleksiyonu</h3><button onClick={() => { setCategory("Kadın"); document.querySelector("#urunler")?.scrollIntoView({ behavior: "smooth" }); }}>Keşfet <Icon name="arrow" /></button></div>
        </article>
        <article className="collection-card">
          <img src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1000&q=85" alt="Erkek koleksiyonu" />
          <div><p>Modern Silüetler</p><h3>Erkek Koleksiyonu</h3><button onClick={() => { setCategory("Erkek"); document.querySelector("#urunler")?.scrollIntoView({ behavior: "smooth" }); }}>Keşfet <Icon name="arrow" /></button></div>
        </article>
      </section>

      <section className="products-section" id="urunler">
        <div className="section-heading"><div><p className="eyebrow">SEÇKİN ÜRÜNLER</p><h2>Çok Satanlar</h2></div></div>
        <div className="filters">
          <div className="category-tabs">
            {["Tümü", "Kadın", "Erkek", "Aksesuar"].map((item) => <button className={category === item ? "active" : ""} key={item} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <select aria-label="Sıralama" value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Önerilen</option>
            <option value="low">Fiyat: Artan</option>
            <option value="high">Fiyat: Azalan</option>
          </select>
        </div>
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image" onClick={() => openProduct(product)}>
                {product.badge && <span className="badge">{product.badge}</span>}
                <button className={favorites.includes(product.id) ? "favorite active" : "favorite"} aria-label="Favorilere ekle" onClick={(event) => { event.stopPropagation(); toggleFavorite(product.id); }}><Icon name="heart" size={19}/></button>
                <img src={product.image} alt={product.name} />
                <button className="quick-add" onClick={(event) => { event.stopPropagation(); addToCart(product); }}>Hızlı Sepete Ekle</button>
              </div>
              <button className="product-info" onClick={() => openProduct(product)}>
                <div><h3>{product.name}</h3><p>{product.category}</p></div>
                <div className="price">{product.oldPrice && <del>{product.oldPrice.toLocaleString("tr-TR")} TL</del>}<strong>{product.price.toLocaleString("tr-TR")} TL</strong></div>
              </button>
            </article>
          ))}
        </div>
        {visibleProducts.length === 0 && <p className="no-results">Aramanızla eşleşen ürün bulunamadı.</p>}
      </section>

      <section className="campaign">
        <div><p>ÖZEL KAMPANYA</p><h2>Seçili Günlük Parçalarda<br/><span>%20 İndirim</span></h2><button onClick={() => setCategory("Tümü")}>Koleksiyonları İncele <Icon name="arrow" /></button></div>
        <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85" alt="Kampanya koleksiyonu" />
      </section>

      <section className="benefits">
        <article><Icon name="truck" size={28}/><div><h3>Ücretsiz Kargo</h3><p>1500 TL üzeri siparişlerde</p></div></article>
        <article><Icon name="return" size={28}/><div><h3>Kolay İade</h3><p>14 gün içerisinde ücretsiz iade</p></div></article>
        <article><Icon name="shield" size={28}/><div><h3>Güvenli Ödeme</h3><p>256-bit SSL güvenliği</p></div></article>
      </section>

      <section className="newsletter">
        <div><p className="eyebrow">NOVARA BÜLTENİ</p><h2>İlk sen haberin olsun.</h2><p>Yeni koleksiyonlar, özel etkinlikler ve sürpriz tekliflere ilk erişim.</p></div>
        <form onSubmit={(event) => { event.preventDefault(); notify("Bültene başarıyla kaydoldunuz"); (event.target as HTMLFormElement).reset(); }}>
          <input type="email" required placeholder="E-posta adresiniz" aria-label="E-posta adresiniz" />
          <button type="submit" aria-label="Abone ol"><Icon name="arrow" /></button>
        </form>
      </section>

      <footer>
        <div className="footer-brand"><a className="logo" href="#">NOVARA</a><p>Modern yaşamın zamansız parçası.</p></div>
        <div><h3>Alışveriş</h3><a href="#urunler">Yeni Gelenler</a><a href="#urunler">Kadın</a><a href="#urunler">Erkek</a><a href="#urunler">İndirimler</a></div>
        <div><h3>Müşteri Hizmetleri</h3><a href="#">İletişim</a><a href="#">Kargo & Teslimat</a><a href="#">İade & Değişim</a><a href="#">Beden Rehberi</a></div>
        <div><h3>Bizi Takip Et</h3><a href="#" className="instagram"><Icon name="instagram" /> Instagram</a></div>
        <div className="footer-bottom"><p>© 2026 NOVARA. Tüm hakları saklıdır.</p><div><a href="#">Gizlilik</a><a href="#">Çerezler</a><a href="#">KVKK</a></div></div>
      </footer>

      {selected && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <div className="product-modal">
            <button className="modal-close" aria-label="Kapat" onClick={() => setSelected(null)}><Icon name="close" /></button>
            <div className="modal-image"><img src={selected.image} alt={selected.name}/></div>
            <div className="modal-info">
              <p className="eyebrow">{selected.category}</p><h2>{selected.name}</h2>
              <div className="modal-price">{selected.oldPrice && <del>{selected.oldPrice.toLocaleString("tr-TR")} TL</del>}<strong>{selected.price.toLocaleString("tr-TR")} TL</strong></div>
              <p className="description">{selected.description}</p>
              <div className="option"><div className="option-heading"><strong>Renk</strong></div><div className="colors">{selected.colors.map((color) => <button key={color} className={selectedColor === color ? "selected" : ""} style={{ backgroundColor: color }} aria-label={`Renk ${color}`} onClick={() => setSelectedColor(color)} />)}</div></div>
              {selected.category !== "Aksesuar" && <div className="option"><div className="option-heading"><strong>Beden</strong><button>Beden Rehberi</button></div><div className="sizes">{["XS","S","M","L","XL"].map((item) => <button className={size === item ? "selected" : ""} key={item} onClick={() => setSize(item)}>{item}</button>)}</div></div>}
              <div className="purchase-row"><div className="quantity"><button aria-label="Azalt" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Icon name="minus" size={16}/></button><span>{quantity}</span><button aria-label="Artır" onClick={() => setQuantity(quantity + 1)}><Icon name="plus" size={16}/></button></div><button className="add-button" onClick={() => { addToCart(selected, size, quantity, selectedColor); setSelected(null); }}>Sepete Ekle</button></div>
              <div className="product-details"><details open><summary>Ürün Detayları</summary><p>Premium kumaş, rahat kesim ve özenli işçilik. Ürün renkleri ekranda görülen tonlarda değişiklik gösterebilir.</p></details><details><summary>Teslimat & İade</summary><p>1-3 iş günü içinde gönderim. 14 gün içinde ücretsiz iade.</p></details></div>
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <>
          <button className="cart-backdrop" aria-label="Sepeti kapat" onClick={() => setCartOpen(false)} />
          <aside className="cart-drawer" aria-label="Alışveriş sepeti">
            <div className="cart-header"><h2>Sepetim <span>({cartCount})</span></h2><button aria-label="Kapat" onClick={() => setCartOpen(false)}><Icon name="close"/></button></div>
            <div className="cart-content">
              {cart.length === 0 ? <div className="empty-cart"><Icon name="bag" size={42}/><h3>Sepetiniz boş</h3><p>Yeni sezon parçalarını keşfetmeye başlayın.</p><button onClick={() => setCartOpen(false)}>Alışverişe Devam Et</button></div> :
              cart.map((item, index) => (
                <article className="cart-item" key={`${item.id}-${item.size}-${item.color}`}>
                  <img src={item.image} alt={item.name}/>
                  <div><h3>{item.name}</h3><p>{item.size} / Renk</p><strong>{item.price.toLocaleString("tr-TR")} TL</strong><div className="cart-item-actions"><div className="quantity small"><button onClick={() => updateQuantity(index, -1)}><Icon name="minus" size={13}/></button><span>{item.quantity}</span><button onClick={() => updateQuantity(index, 1)}><Icon name="plus" size={13}/></button></div><button className="remove" aria-label="Ürünü sil" onClick={() => setCart((current) => current.filter((_, itemIndex) => itemIndex !== index))}><Icon name="trash" size={17}/></button></div></div>
                </article>
              ))}
            </div>
            {cart.length > 0 && <div className="cart-footer"><div><span>Ara Toplam</span><strong>{subtotal.toLocaleString("tr-TR")} TL</strong></div><div><span>Genel Toplam</span><strong>{subtotal.toLocaleString("tr-TR")} TL</strong></div><button onClick={() => notify("Ödeme adımına yönlendiriliyorsunuz")}>Sepeti Tamamla</button><button className="continue" onClick={() => setCartOpen(false)}>Alışverişe Devam Et</button></div>}
          </aside>
        </>
      )}

      {toast && <div className="toast">{toast}</div>}
    </main>
  );
}
