// app/kajian/akhlak/akhlak-mulia/page.jsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function AkhlakMulia() {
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
                <h1 className="kajian-detail-title">Akhlak Mulia dalam Kehidupan Sehari-hari</h1>
                <div className="kajian-detail-meta">
                    <span className="meta-item">👤 Ust. Dina Aulia</span>
                    <span className="meta-item">🗓️ 5 November 2025</span>
                    <span className="meta-item">⏱️ 60 menit</span>
                </div>
            </div>

            <div className="kajian-detail-content">
                <div className="kajian-intro">
                    <p className="intro-text">
                        Bagaimana menerapkan akhlak Rasulullah dalam keluarga, pekerjaan, dan sosial media.
                    </p>
                </div>

                <article className="kajian-article">
                    <section className="section">
                        <h2 className="section-title">❤️ Akhlak Mulia dalam Kehidupan Sehari-hari</h2>
                        <p className="paragraph">
                            Akhlak mulia adalah perilaku yang baik dan terpuji, yang sesuai dengan ajaran Islam.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">1. Jujur</h3>
                        <p className="paragraph">
                            Jujur adalah akhlak yang sangat penting dalam Islam. Rasulullah ﷺ bersabda: <em>"Sesungguhnya kejujuran membawa kepada kebaikan, dan kebaikan membawa ke surga."</em> (HR. Bukhari)
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">2. Sabar</h3>
                        <p className="paragraph">
                            Sabar adalah akhlak yang sangat mulia. Allah SWT berfirman: <em>"Dan bersabarlah, sesungguhnya Allah bersama orang-orang yang sabar."</em> (QS Al-Anfal: 46)
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">3. Toleransi</h3>
                        <p className="paragraph">
                            Toleransi adalah sikap menghargai perbedaan. Rasulullah ﷺ bersabda: <em>"Tidak sempurna iman seseorang di antara kamu hingga ia mencintai untuk saudaranya apa yang ia cintai untuk dirinya sendiri."</em> (HR. Bukhari)
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">4. Sopan Santun</h3>
                        <p className="paragraph">
                            Sopan santun adalah akhlak yang sangat penting dalam pergaulan. Rasulullah ﷺ bersabda: <em>"Barangsiapa yang ingin masuk surga, maka hendaklah ia berbicara yang baik atau diam."</em> (HR. Bukhari)
                        </p>
                    </section>

                    <section className="section conclusion">
                        <p className="paragraph">
                            Demikianlah beberapa akhlak mulia yang bisa kita terapkan dalam kehidupan sehari-hari. Semoga kita senantiasa memiliki akhlak yang mulia.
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