// app/kajian/sirah/hijrah/page.jsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SirahHijrah() {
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
                <div className="kajian-detail-badge" style={{ backgroundColor: '#4A5D2F' }}>SIRAH</div>
                <h1 className="kajian-detail-title">Sirah Nabi Muhammad: Peristiwa Hijrah</h1>
                <div className="kajian-detail-meta">
                    <span className="meta-item">👤 Ust. Yusuf Al-Hafiz</span>
                    <span className="meta-item">🗓️ 1 November 2025</span>
                    <span className="meta-item">⏱️ 50 menit</span>
                </div>
            </div>

            <div className="kajian-detail-content">
                <div className="kajian-intro">
                    <p className="intro-text">
                        Pelajaran kepemimpinan, ketabahan, dan strategi dari perjalanan hijrah Rasulullah ﷺ.
                    </p>
                </div>

                <article className="kajian-article">
                    <section className="section">
                        <h2 className="section-title">⚔️ Sirah Nabi Muhammad: Peristiwa Hijrah</h2>
                        <p className="paragraph">
                            Hijrah adalah perpindahan Rasulullah ﷺ dari Mekkah ke Madinah. Peristiwa ini sangat penting dalam sejarah Islam, karena menjadi awal dari negara Islam.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">1. Latar Belakang Hijrah</h3>
                        <p className="paragraph">
                            Rasulullah ﷺ dan para sahabat mengalami banyak tekanan dan penyiksaan dari Quraisy. Untuk menyelamatkan diri dan menyebarkan Islam, Rasulullah ﷺ memutuskan untuk hijrah ke Madinah.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">2. Persiapan Hijrah</h3>
                        <p className="paragraph">
                            Rasulullah ﷺ mempersiapkan hijrah dengan sangat matang. Beliau memilih Ali bin Abi Thalib untuk tidur di tempat tidurnya, dan Abu Bakar untuk menemani perjalanan.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">3. Perjalanan Hijrah</h3>
                        <p className="paragraph">
                            Rasulullah ﷺ dan Abu Bakar berjalan kaki selama beberapa hari, hingga sampai di Madinah. Selama perjalanan, mereka bersembunyi di Gua Thaur untuk menghindari pengejaran Quraisy.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">4. Kedatangan di Madinah</h3>
                        <p className="paragraph">
                            Ketika Rasulullah ﷺ tiba di Madinah, penduduk Madinah menyambut beliau dengan penuh sukacita. Beliau kemudian membangun masjid dan membentuk negara Islam.
                        </p>
                    </section>

                    <section className="section conclusion">
                        <p className="paragraph">
                            Demikianlah peristiwa hijrah Rasulullah ﷺ. Semoga kita dapat mengambil pelajaran dari peristiwa ini.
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