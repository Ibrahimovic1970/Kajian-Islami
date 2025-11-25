// components/layout/Footer.jsx
export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <h3 className="footer-title">Nur Ilmi</h3>
                        <p className="footer-desc">
                            Ilmu yang bermanfaat adalah amal yang tak pernah putus. Platform untuk belajar dan mengamalkan ajaran Islam.
                        </p>
                    </div>
                    <div className="footer-col">
                        <h4 className="footer-subtitle">Tautan Cepat</h4>
                        <ul className="footer-links">
                            <li><a href="/">Beranda</a></li>
                            <li><a href="/kajian">Kajian</a></li>
                            <li><a href="/artikel">Artikel</a></li>
                            <li><a href="/tentang">Tentang Kami</a></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4 className="footer-subtitle">Kontak</h4>
                        <address className="footer-contact">
                            <p>📧 <a href="mailto:info@nurilmi.com">info@nurilmi.com</a></p>
                            <p>📱 <a href="tel:+6281234567890">+62 812-3456-7890</a></p>
                        </address>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Nur Ilmi. Semua hak dilindungi.</p>
                </div>
            </div>
        </footer>
    );
}