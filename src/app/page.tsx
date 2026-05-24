import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const categories = [
  {
    name: "Kuruyemiş",
    slug: "kuruyemis",
    image:
      "https://images.unsplash.com/photo-1542990253-a781e04c0082?w=600&q=85",
  },
  {
    name: "Kuru Meyveler",
    slug: "kuru-meyveler",
    image:
      "https://images.unsplash.com/photo-1587334207639-d966843f9014?w=600&q=85",
  },
  {
    name: "Leblebi",
    slug: "leblebi",
    image:
      "https://images.unsplash.com/photo-1515670112266-c6d33ec59d6b?w=600&q=85",
  },
  {
    name: "Premium Seçki",
    slug: "premium",
    image:
      "https://images.unsplash.com/photo-1772986754479-adf55e99d3c8?w=600&q=85",
  },
];

const trustItems = [
  { title: "Premium Kalite", desc: "Özenle seçilmiş en taze ürünler" },
  { title: "Hızlı Teslimat", desc: "950₺ üzeri kargo ücretsiz" },
  { title: "Güvenli Alışveriş", desc: "WhatsApp üzerinden güvenli sipariş" },
  { title: "CarrefourSA", desc: "Seçili mağazalarımızda da bulabilirsiniz" },
];

export default function Home() {
  const featuredProducts = products.filter(
    (p) => p.badges && p.badges.length > 0
  );

  return (
    <div style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <Header />

        {/* Brand Header */}
        <section className="brand-header">
          <div className="container">
            <h1 className="brand-title">SAFRAN</h1>
            <p className="brand-subtitle">Premium Kuruyemiş</p>
            <div className="brand-line"></div>
          </div>
        </section>

        {/* Categories */}
        <section className="categories-section">
          <div className="container">
            <div className="categories-grid">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/kuruyemis${cat.slug === "kuruyemis" ? "" : `?category=${cat.slug}`}`}
                  className="category-card"
                >
                  <img src={cat.image} alt={cat.name} loading="lazy" />
                  <div className="category-card-overlay">
                    <span className="category-card-title">{cat.name}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured products */}
        <section className="products-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">
                Öne <strong>Çıkanlar</strong>
              </h2>
            </div>
            <div className="products-grid">
              {featuredProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: "40px" }}>
              <Link
                href="/kuruyemis"
                style={{
                  display: "inline-flex",
                  background: "var(--primary)",
                  color: "white",
                  padding: "14px 32px",
                  borderRadius: "2px",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                Tüm Ürünleri Gör
              </Link>
            </div>
          </div>
        </section>

        {/* Trust badges */}
        <section className="trust-section">
          <div className="container">
            <div className="trust-grid">
              {trustItems.map((item) => (
                <div key={item.title} className="trust-item">
                  <div className="trust-item-title">{item.title}</div>
                  <div className="trust-item-desc">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CarrefourSA mention */}
        <section className="carrefour-banner">
          <div className="container">
            <div className="carrefour-badge">
              <div className="carrefour-badge-text">
                Safran ürünlerini <strong>CarrefourSA</strong> seçili mağazalarımızda da bulabilirsiniz.
              </div>
            </div>
          </div>
        </section>

        {/* SEO content */}
        <section className="seo-content">
          <div className="container">
            <h2>Safran Premium Kuruyemiş</h2>
            <p>
              Safran olarak, doğanın en değerli armağanlarını sofralarınıza taşıyoruz. Her bir ürünümüz, özenle seçilmiş ve tazeliğini koruyacak şekilde paketlenmiştir. CarrefourSA seçili tezgahlarımızda da bulabileceğiniz ürünlerimiz, kalite ve lezzetten ödün vermeyenler için özel olarak hazırlanmıştır.
            </p>
            <h3>Kuruyemişlerin Besin Değerleri</h3>
            <ul>
              <li><strong>Kalp Sağlığını Destekler:</strong> Kuruyemişler, içerdikleri sağlıklı yağ asitleri sayesinde kalp sağlığınızı korumaya yardımcı olur.</li>
              <li><strong>Tokluk Hissi Sağlar:</strong> Yüksek lif ve protein içeriğiyle uzun süre tok kalmanıza destek olur.</li>
              <li><strong>Antioksidan Gücü:</strong> Özellikle badem, ceviz ve fındıkta bulunan E vitamini güçlü bir antioksidandır.</li>
              <li><strong>Metabolizmayı Hızlandırır:</strong> İçerdikleri B grubu vitaminleri ve minerallerle metabolizmanın düzenli çalışmasına katkıda bulunur.</li>
            </ul>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
