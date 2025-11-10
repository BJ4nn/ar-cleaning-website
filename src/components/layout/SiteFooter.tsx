import Link from "next/link";

const legalLinks = [
  { href: "/reklamacny-poriadok", label: "📋 Reklamačný poriadok" },
  { href: "/ochrana-osobnych-udajov", label: "🔒 Ochrana osobných údajov" },
  { href: "/vseobecne-obchodne-podmienky", label: "📄 Všeobecné obchodné podmienky" },
  { href: "/privacy", label: "🛡️ Privacy Policy" },
  { href: "/cookies", label: "🍪 Politika cookies" },
] as const;

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>O nás</h3>
            <p>
              Profesionálne tepovanie sedačiek, matracov a kobercov s garantovanými výsledkami.
              Vaša spokojnosť je naša priorita.
            </p>
          </div>
          <div className="footer-section">
            <h3>Dôležité informácie</h3>
            <div className="footer-legal-links">
              {legalLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="footer-section">
            <h3>Kontaktujte nás</h3>
            <p>📞 +421 944 019 954</p>
            <p>📧 arcleaningba@gmail.com</p>
            <p>🏠 Bratislava a okolie</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 AR Cleaning. Všetky práva vyhradené.</p>
        </div>
      </div>
    </footer>
  );
}
