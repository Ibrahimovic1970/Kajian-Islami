// app/kajian/akhlak/doa-harian/page.jsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function DoaHarian() {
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
                <div className="kajian-detail-badge" style={{ backgroundColor: '#8B5E3C' }}>AKHLAK</div>
                <h1 className="kajian-detail-title">Doa-doa Harian yang Dianjurkan</h1>
                <div className="kajian-detail-meta">
                    <span className="meta-item">👤 Ust. Amira Zainab</span>
                    <span className="meta-item">🗓️ 25 Oktober 2025</span>
                    <span className="meta-item">⏱️ 25 menit</span>
                </div>
            </div>

            <div className="kajian-detail-content">
                <div className="kajian-intro">
                    <p className="intro-text">
                        Kumpulan doa yang diajarkan Rasulullah untuk pagi, sore, dan aktivitas sehari-hari.
                    </p>
                </div>

                <article className="kajian-article">
                    <section className="section">
                        <h2 className="section-title">🙏 Doa-doa Harian yang Dianjurkan</h2>
                        <p className="paragraph">
                            Rasulullah ﷺ adalah contoh sempurna dalam segala aspek kehidupan, termasuk dalam berdoa.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">1. Doa Pagi Hari</h3>
                        <p className="paragraph">
                            <em>"Ya Allah, Engkaulah Penciptaku, Engkaulah Rabbku, dan aku adalah hamba-Mu. Aku berada di atas janji-Mu dan anugerah-Mu yang Engkau berikan kepadaku. Aku berlindung kepada-Mu dari kejahatan yang kulakukan. Aku mengakui nikmat-Mu atasku, dan aku mengakui dosaku, maka ampunilah aku. Sesungguhnya tidak ada yang dapat mengampuni dosa kecuali Engkau."</em> (HR. Bukhari)
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">2. Doa Sore Hari</h3>
                        <p className="paragraph">
                            <em>"Ya Allah, dengan nama-Mu aku hidup dan mati."</em> (HR. Muslim)
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">3. Doa Masuk Rumah</h3>
                        <p className="paragraph">
                            <em>"Ya Allah, aku memohon kepada-Mu dengan nama-nama-Mu yang paling baik, dan sifat-sifat-Mu yang paling agung, agar Engkau memberiku kebaikan di rumah ini, dan menjauhkan darinya keburukan."</em> (HR. Abu Dawud)
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">4. Doa Keluar Rumah</h3>
                        <p className="paragraph">
                            <em>"Dengan nama Allah, aku bertawakkal kepada Allah, tidak ada kekuatan dan daya kecuali dengan Allah."</em> (HR. Tirmidzi)
                        </p>
                    </section>

                    <section className="section conclusion">
                        <p className="paragraph">
                            Demikianlah doa-doa harian yang dianjurkan Rasulullah ﷺ. Amalkan setiap hari, dan rasakan ketenangan hati serta perlindungan dari Allah.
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