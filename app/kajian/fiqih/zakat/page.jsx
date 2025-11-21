// app/kajian/fiqh/zakat/page.jsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function FiqhZakat() {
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
                <h1 className="kajian-detail-title">Hukum Zakat Mal dan Fitrah</h1>
                <div className="kajian-detail-meta">
                    <span className="meta-item">👤 Ust. Rizki Maulana</span>
                    <span className="meta-item">🗓️ 20 Oktober 2025</span>
                    <span className="meta-item">⏱️ 40 menit</span>
                </div>
            </div>

            <div className="kajian-detail-content">
                <div className="kajian-intro">
                    <p className="intro-text">
                        Penjelasan rinci tentang nishab, kadar, dan waktu pembayaran zakat mal dan fitrah.
                    </p>
                </div>

                <article className="kajian-article">
                    <section className="section">
                        <h2 className="section-title">💰 Hukum Zakat Mal dan Fitrah</h2>
                        <p className="paragraph">
                            Zakat adalah rukun Islam ketiga, dan wajib dilaksanakan oleh setiap muslim yang memiliki harta melebihi nishab.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">1. Nishab Zakat Mal</h3>
                        <p className="paragraph">
                            Nishab zakat mal adalah batas minimum harta yang wajib dizakati. Untuk emas, nishabnya adalah 85 gram, dan untuk perak adalah 595 gram. Jika harta Anda melebihi nishab, maka wajib dizakati 2,5%.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">2. Kadar Zakat Mal</h3>
                        <p className="paragraph">
                            Kadar zakat mal adalah 2,5% dari harta yang dimiliki. Misalnya, jika Anda memiliki uang sebesar Rp 10.000.000, maka zakat yang harus Anda keluarkan adalah Rp 250.000.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">3. Waktu Pembayaran Zakat Mal</h3>
                        <p className="paragraph">
                            Zakat mal wajib dibayarkan setiap tahun sekali, setelah harta Anda mencapai nishab dan telah berlalu satu tahun hijriyah (haul). Tidak ada waktu khusus, asalkan sudah memenuhi syarat.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">4. Nishab Zakat Fitrah</h3>
                        <p className="paragraph">
                            Nishab zakat fitrah adalah satu sha’ (sekitar 2,7 kg) makanan pokok seperti beras, gandum, atau kurma. Zakat fitrah wajib dibayarkan oleh setiap muslim, baik laki-laki maupun perempuan, anak-anak maupun dewasa.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">5. Kadar Zakat Fitrah</h3>
                        <p className="paragraph">
                            Kadar zakat fitrah adalah satu sha’ makanan pokok. Jika Anda ingin membayar dalam bentuk uang, maka nilainya disesuaikan dengan harga pasar makanan pokok di daerah Anda.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">6. Waktu Pembayaran Zakat Fitrah</h3>
                        <p className="paragraph">
                            Zakat fitrah wajib dibayarkan sebelum shalat Idul Fitri, paling lambat sebelum imam membaca takbir pertama. Jika dibayarkan setelah shalat Idul Fitri, maka tidak lagi disebut zakat fitrah, melainkan sedekah biasa.
                        </p>
                    </section>

                    <section className="section conclusion">
                        <p className="paragraph">
                            Demikianlah penjelasan rinci tentang nishab, kadar, dan waktu pembayaran zakat mal dan fitrah. Semoga kita senantiasa menjaga zakat kita agar sah dan diterima oleh Allah.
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