// components/layout/Header.jsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Header() {
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > 60 && currentScrollY > lastScrollY) {
                setIsVisible(false);
            } else if (currentScrollY < lastScrollY || currentScrollY < 60) {
                setIsVisible(true);
            }
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    return (
        <header className={`header ${isVisible ? 'visible' : 'hidden'} ${lastScrollY > 60 ? 'scrolled' : ''}`}>
            <div className="container">
                <Link href="/" className="logo">
                    <span className="logo-icon">🕯️</span>
                    <span className="logo-text">Nur Ilmi</span>
                </Link>
                <nav className="nav">
                    <Link href="/">Beranda</Link>
                    <Link href="/kajian">Kajian</Link>
                    <Link href="/artikel">Artikel</Link>
                    <Link href="/tentang">Tentang</Link>
                </nav>
            </div>
        </header>
    );
}