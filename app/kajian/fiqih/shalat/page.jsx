// app/kajian/fiqh/shalat/page.jsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function FiqhShalat() {
    const ref = useRef(null);

    useEffect(() => {
        if (ref.current) {
            gsap.from(ref.current, {
                y: 40,
                opacity: 1,
                duration: 0.7,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: ref.current,
                    start: 'top 90%',
                }
            });
        }
    }, []);

    return (
        <div className="kajian-detail-page" ref={ref}>
            <div className="kajian-detail-header">
                <div className="kajian-detail-badge" style={{ backgroundColor: '#6B4E32' }}>FIQH</div>
                <h1 className="kajian-detail-title">Fiqh Shalat: Tata Cara dan Kesalahan Umum</h1>
                <div className="kajian-detail-meta">
                    <span className="meta-item">👤 Ust. Muhammad Ridwan</span>
                    <span className="meta-item">🗓️ 10 November 2025</span>
                    <span className="meta-item">⏱️ 30 menit</span>
                </div>
            </div>

            <div className="kajian-detail-content">
                <div className="kajian-intro">
                    <p className="intro-text">
                        Panduan praktis shalat wajib dan sunnah, serta kesalahan yang sering dilakukan tanpa disadari.
                    </p>
                </div>

                <article className="kajian-article">
                    <section className="section">
                        <h2 className="section-title">📖 Fiqh Shalat: Tata Cara dan Kesalahan Umum</h2>
                        <p className="paragraph">
                            Shalat adalah rukun Islam kedua, dan wajib dilaksanakan oleh setiap muslim yang sudah baligh dan berakal.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">1. Syarat Sah Shalat</h3>
                        <ul className="content-list">
                            <li>Islam</li>
                            <li>Baligh</li>
                            <li>Berakal</li>
                            <li>Suci dari hadats besar dan kecil</li>
                            <li>Menghadap kiblat</li>
                            <li>Mencakup waktu shalat</li>
                        </ul>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">2. Rukun Shalat</h3>
                        <ul className="content-list">
                            <li>Niat</li>
                            <li>Takbiratul ihram</li>
                            <li>Membaca Al-Fatihah</li>
                            <li>Ruku’</li>
                            <li>I’tidal</li>
                            <li>Sujud</li>
                            <li>Duduk di antara dua sujud</li>
                            <li>Tasyahud akhir</li>
                            <li>Salam</li>
                        </ul>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">3. Kesalahan Umum</h3>
                        <ul className="content-list">
                            <li>Tidak membaca Al-Fatihah</li>
                            <li>Ruku’ dan sujud yang tidak sempurna</li>
                            <li>Tidak membaca doa setelah ruku’ dan sujud</li>
                            <li>Tidak membaca tasyahud akhir</li>
                            <li>Tidak salam</li>
                        </ul>
                    </section>

                    <section className="section conclusion">
                        <p className="paragraph">
                            Demikianlah tata cara shalat wajib dan sunnah, serta kesalahan umum yang sering dilakukan. Semoga kita senantiasa menjaga shalat kita agar sah dan diterima oleh Allah.
                        </p>
                    </section>
                </article>

                <div className="kajian-actions">
                    <a href="/kajian" className="btn-back">← Kembali ke Daftar Kajian</a>
                </div>
            </div>
        </div>
    );
}