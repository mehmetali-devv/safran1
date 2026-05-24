export interface Product {
  slug: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  badges?: string[];
}

export const products: Product[] = [
  {
    slug: "luks-karisik-kavrulmus-kuruyemis",
    name: "Lüks Karışık Kavrulmuş Kuruyemiş",
    price: 165.0,
    image: "https://images.unsplash.com/photo-1542990253-a781e04c0082?w=800&q=85",
    category: "kuruyemis",
    description:
      "Özenle seçilmiş fındık, badem, kaju ve Antep fıstığının kusursuz uyumu. Hafifçe kavrularak çıtırlığı zirveye taşınan bu özel karışım, günün her anına eşlik edecek eşsiz bir lezzet sunuyor.",
    badges: ["Çok Satan"],
  },
  {
    slug: "makademya-findigi",
    name: "Makademya Fındığı",
    price: 320.0,
    image: "https://images.unsplash.com/photo-1761095596792-37a3a4c3ecc7?w=800&q=85",
    category: "kuruyemis",
    description:
      "Dünyanın en değerli kuruyemişlerinden biri olan makademya, kremsi dokusu ve hafif tatlı aromasıyla damaklarda iz bırakır. Safran kalitesiyle özenle seçilmiş, iri taneli makademyalar.",
  },
  {
    slug: "kabuklu-kaju",
    name: "Kabuklu Kaju",
    price: 175.0,
    image: "https://images.unsplash.com/photo-1615485925873-7ecbbe90a866?w=800&q=85",
    category: "kuruyemis",
    description:
      "Hafif kavrulmuş kabuklu kajunun eşsiz çıtırlığı. Besleyici ve doyurucu yapısıyla sağlıklı atıştırmalık arayanların vazgeçilmezi.",
    badges: ["Yeni"],
  },
  {
    slug: "antep-fistigi-double",
    name: "Lüks Double Antep Fıstığı",
    price: 245.0,
    image: "https://images.unsplash.com/photo-1772986754479-adf55e99d3c8?w=800&q=85",
    category: "kuruyemis",
    description:
      "Gaziantep'in bereketli topraklarından gelen, iri taneli double Antep fıstığı. Eşsiz aroması ve lezzetiyle kendine hayran bırakan bir klasik.",
    badges: ["Premium"],
  },
  {
    slug: "cig-badem-double",
    name: "Double Çiğ Badem",
    price: 155.0,
    image: "https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=800&q=85",
    category: "kuruyemis",
    description:
      "Doğallığını koruyan, işlenmemiş çiğ badem. E vitamini deposu bu lezzetli atıştırmalık, sağlıklı beslenme rutininizin yıldızı olacak.",
  },
  {
    slug: "pikan-cevizi",
    name: "Pikan Cevizi",
    price: 385.0,
    image: "https://images.unsplash.com/photo-1524593000379-d4729b2c4f99?w=800&q=85",
    category: "kuruyemis",
    description:
      "Amerika'nın güneyinden gelen bu asil ceviz türü, tereyağımsı dokusu ve tatlı aromasıyla unutulmaz bir lezzet sunuyor. Safran seçkisiyle.",
    badges: ["Premium"],
  },
  {
    slug: "brezilya-cevizi",
    name: "Brezilya Cevizi",
    price: 475.0,
    image: "https://images.unsplash.com/photo-1611774017274-ec655f187ef3?w=800&q=85",
    category: "kuruyemis",
    description:
      "Amazon yağmur ormanlarından sofralarınıza uzanan egzotik bir lezzet. Selenyum zengini Brezilya cevizi, hem sağlık hem lezzet arayanlar için.",
    badges: ["Egzotik"],
  },
  {
    slug: "kabak-cekirdegi-ici",
    name: "Kabak Çekirdeği İçi",
    price: 95.0,
    image: "https://images.unsplash.com/photo-1508061110522-9ee0a799e290?w=800&q=85",
    category: "kuruyemis",
    description:
      "Özenle seçilmiş, taze kabak çekirdeği içleri. Çinko ve magnezyum deposu bu besleyici atıştırmalık, günlük enerji ihtiyacınızı karşılar.",
  },
  {
    slug: "kelebek-ceviz-ici",
    name: "Kelebek Ceviz İçi (Yerli)",
    price: 145.0,
    image: "https://images.unsplash.com/photo-1524593656068-fbac72624bb0?w=800&q=85",
    category: "kuruyemis",
    description:
      "Türkiye'nin en iyi cevizlerinden özenle ayrıştırılmış kelebek ceviz içleri. Doğal omega-3 kaynağı, taptaze ve çıtır.",
  },
  {
    slug: "giresun-cig-findik",
    name: "Giresun Çiğ Fındık",
    price: 120.0,
    image: "https://images.unsplash.com/photo-1635843130314-c0b5cc832b79?w=800&q=85",
    category: "kuruyemis",
    description:
      "Karadeniz'in incisi Giresun'dan gelen, tombul ve lezzetli fındıklar. Doğal haliyle, hiçbir işlem görmeden sofralarınıza.",
  },
  {
    slug: "kavrulmus-findik",
    name: "Kavrulmuş Fındık",
    price: 135.0,
    image: "https://images.unsplash.com/photo-1626697556426-8a55a8af4999?w=800&q=85",
    category: "kuruyemis",
    description:
      "Özenle kavrularak aromasını zirveye taşıyan Karadeniz fındığı. Çıtırlığı ve yoğun lezzetiyle vazgeçilmeziniz olacak.",
  },
  {
    slug: "tuzlu-fistik",
    name: "Tuzlu Fıstık",
    price: 85.0,
    image: "https://images.unsplash.com/photo-1598049025533-dbd5c11c2462?w=800&q=85",
    category: "kuruyemis",
    description:
      "Hafifçe tuzlanmış, kavrulmuş yer fıstığı. Dengeli tuz oranıyla lezzetini koruyan, klasik bir vazgeçilmez.",
  },
  {
    slug: "seker-leblebi",
    name: "Şeker Leblebi",
    price: 55.0,
    image: "https://images.unsplash.com/photo-1515670112266-c6d33ec59d6b?w=800&q=85",
    category: "leblebi",
    description:
      "Geleneksel lezzet şeker leblebi, Safran yorumuyla buluştu. Hafif tatlı ve çıtır, çay saatlerinin en keyifli eşlikçisi.",
  },
  {
    slug: "citir-leblebi",
    name: "Çıtır Leblebi",
    price: 50.0,
    image: "https://images.unsplash.com/photo-1601368184629-7b5843f19e47?w=800&q=85",
    category: "leblebi",
    description:
      "Safran'ın özel kavurma tekniğiyle hazırlanan çıtır leblebi. Hafifliği ve yoğun lezzetiyle gönlünüzü fethedecek.",
  },
  {
    slug: "sultaniye-kuru-uzum",
    name: "Sultaniye Sarı Çekirdeksiz Kuru Üzüm",
    price: 75.0,
    image: "https://images.unsplash.com/photo-1587334207639-d966843f9014?w=800&q=85",
    category: "kuru-meyveler",
    description:
      "Ege'nin bereketli bağlarından gelen, doğal tatlılığıyla öne çıkan çekirdeksiz kuru üzüm. Sağlıklı tatlı ihtiyacınız için ideal.",
  },
  {
    slug: "kavrulmus-badem",
    name: "Kavrulmuş Badem",
    price: 145.0,
    image: "https://images.unsplash.com/photo-1615485737457-f07082c77813?w=800&q=85",
    category: "kuruyemis",
    description:
      "Hafifçe kavrularak çıtırlığı ve aroması zirveye taşınmış bademler. Protein ve sağlıklı yağ deposu, lezzetli bir atıştırmalık.",
    badges: ["Fit"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}
