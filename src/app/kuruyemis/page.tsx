import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products, getProductsByCategory } from "@/data/products";

type Props = {
  searchParams: Promise<{ category?: string }>;
};

export default async function KuruyemisPage({ searchParams }: Props) {
  const params = await searchParams;
  const category = params.category;
  const filtered = category ? getProductsByCategory(category) : products;

  const categoryTitle = category
    ? category === "kuru-meyveler"
      ? "Kuru Meyveler"
      : category === "leblebi"
      ? "Leblebi"
      : "Kuruyemiş"
    : "Kuruyemiş";

  return (
    <div style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <Header />

        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Ana Sayfa</Link> / <span>{categoryTitle}</span>
          </div>

          <div className="page-header">
            <h1>{categoryTitle}</h1>
            <div className="product-count">{filtered.length} ürün</div>
          </div>

          <div className="products-grid" style={{ paddingBottom: "60px" }}>
            {filtered.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>

        <section className="seo-content">
          <div className="container">
            <h2>Doğadan Sofranıza: Premium Kalite ve En Lezzetli Kuruyemişler</h2>
            <p>
              Safran olarak, en taze ve doğal kuruyemiş çeşitlerini sizlerle
              buluşturuyoruz. Antep fıstığından kajuya, bademden cevize kadar
              geniş ürün yelpazemizde her damak zevkine uygun bir seçenek
              bulabilirsiniz. Tüm siparişlerinizi WhatsApp üzerinden hızlıca
              verebilir, ürünlerimizi CarrefourSA tezgahlarımızdan da temin
              edebilirsiniz.
            </p>
            <h3>Antep Fıstığı</h3>
            <p>
              Gaziantep'in bereketli topraklarından gelen, eşsiz aroması ve
              lezzetiyle öne çıkan Antep fıstığı, protein ve sağlıklı yağlar
              açısından oldukça zengindir. Safran kalitesiyle double ve extra
              seçeneklerimiz mevcuttur.
            </p>
            <h3>Fındık ve Badem Çeşitleri</h3>
            <p>
              Karadeniz'in incisi Giresun fındığı ve özenle seçilmiş badem
              çeşitlerimiz; çiğ, kavrulmuş ve tuzlu seçenekleriyle
              beğeninize sunulmuştur.
            </p>
            <h3>Çekirdek ve Ceviz İçleri</h3>
            <p>
              Kabak çekirdeği içi, ay çekirdeği içi ve kelebek ceviz içi gibi
              pratik atıştırmalıklar, günlük enerji ihtiyacınızı karşılamak
              için idealdir.
            </p>
            <h3>Kuruyemişlerin Besin Değerleri</h3>
            <p>
              Kuruyemişler; sağlıklı yağlar, protein, lif, vitamin ve mineraller
              açısından oldukça zengindir. Düzenli tüketildiğinde kalp
              sağlığını destekler, tokluk hissi sağlar ve antioksidan etkisiyle
              vücudu korur. Safran kalitesiyle, en taze ve doğal kuruyemişleri
              sofranıza taşıyoruz.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
