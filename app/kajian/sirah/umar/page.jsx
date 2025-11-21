// app/kajian/sirah/umar/page.jsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SirahUmar() {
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
                <h1 className="kajian-detail-title">Sirah Sahabat Umar bin Khattab</h1>
                <div className="kajian-detail-meta">
                    <span className="meta-item">👤 Ust. Yusuf Al-Hafiz</span>
                    <span className="meta-item">🗓️ 10 Oktober 2025</span>
                    <span className="meta-item">⏱️ 55 menit</span>
                </div>
            </div>

            <div className="kajian-detail-content">
                <div className="kajian-intro">
                    <p className="intro-text">
                        Perjalanan hidup Umar RA dari musuh Islam hingga menjadi Khalifah yang adil.
                    </p>
                </div>

                <article className="kajian-article">
                    <section className="section">
                        <h2 className="section-title">🛡️ Sirah Sahabat Umar bin Khattab</h2>
                        <p className="paragraph">
                            Umar bin Khattab adalah salah satu sahabat Rasulullah ﷺ yang paling berpengaruh. Ia dikenal sebagai sosok yang keras, tapi adil dan tegas dalam memegang amanah.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">1. Sebelum Masuk Islam</h3>
                        <p className="paragraph">
                            Umar RA awalnya adalah musuh Islam. Ia bahkan pernah berniat membunuh Rasulullah ﷺ. Namun, setelah mendengar surat Thaha, hatinya berubah dan ia masuk Islam.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">2. Setelah Masuk Islam</h3>
                        <p className="paragraph">
                            Setelah masuk Islam, Umar RA menjadi salah satu pendukung terkuat Rasulullah ﷺ. Ia ikut dalam berbagai peperangan dan perjanjian, termasuk Perjanjian Hudaibiyah.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">3. Menjadi Khalifah</h3>
                        <p className="paragraph">
                            Setelah wafatnya Abu Bakar RA, Umar RA diangkat sebagai Khalifah kedua. Ia memimpin dengan adil dan tegas, sehingga masa pemerintahannya dikenal sebagai masa keemasan Islam.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">4. Akhir Hayat</h3>
                        <p className="paragraph">
                            Umar RA wafat pada tahun 23 H, setelah ditikam oleh seorang budak. Sebelum wafat, ia menunjuk enam orang untuk memilih penggantinya, dan akhirnya Utsman bin Affan RA terpilih.
                        </p>
                    </section>

                    <section className="section conclusion">
                        <p className="paragraph">
                            Demikianlah perjalanan hidup Umar RA. Semoga kita dapat mengambil pelajaran dari kehidupannya.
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