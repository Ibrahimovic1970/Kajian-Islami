// app/layout.jsx
import '@/styles/globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata = {
    title: 'Nur Ilmi | Kajian Islami & Artikel Dakwah',
    description: 'Platform ilmu yang bermanfaat untuk kehidupan dunia dan akhirat.',
};

export default function RootLayout({ children }) {
    return (
        <html lang="id">
            <body className="layout-body">
                <Header />
                <main className="main">{children}</main>
                <Footer />
            </body>
        </html>
    );
}