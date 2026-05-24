import Link from "next/link";

const WHATSAPP_NUMBER = "905305180571";
const WHATSAPP_MESSAGE = "Merhaba Safran, sipariş vermek istiyorum.";

export function getWhatsAppUrl(message?: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message || WHATSAPP_MESSAGE)}`;
}

export default function Header() {
  return (
    <>
      <div className="announcement-bar">
        950₺ VE ÜZERİ SİPARİŞLERDE KARGO ÜCRETSİZ! &nbsp;&nbsp;|&nbsp;&nbsp;
        CarrefourSA tezgahlarımızda da sizi bekliyoruz &nbsp;&nbsp;|&nbsp;&nbsp;
        HIZLI TESLİMAT &nbsp;&nbsp;|&nbsp;&nbsp; TAPTAZE ÜRÜNLER
      </div>
      <header className="header">
        <div className="header-inner">
          <Link href="/" className="header-logo">
            SAFRAN<span className="header-logo-dot"></span>
          </Link>
          <nav className="header-nav">
            <Link href="/kuruyemis">Kuruyemiş</Link>
            <Link href="/kuruyemis?category=kuru-meyveler">Kuru Meyveler</Link>
            <Link href="/kuruyemis">Tüm Ürünler</Link>
          </nav>
          <div className="header-actions">
            <button className="header-search-btn" aria-label="Ara">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
