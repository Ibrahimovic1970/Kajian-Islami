// app/kajian/tafsir/al-fatihah/page.jsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function TafsirAlFatihah() {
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
                <div className="kajian-detail-badge" style={{ backgroundColor: '#2E5D4F' }}>TAFSIR</div>
                <h1 className="kajian-detail-title">Tafsir Surat Al-Fatihah: Jalan Menuju Rahmat Allah</h1>
                <div className="kajian-detail-meta">
                    <span className="meta-item">👤 Ust. Ahmad Fauzi, Lc.</span>
                    <span className="meta-item">🗓️ 15 November 2025</span>
                    <span className="meta-item">⏱️ 45 menit</span>
                </div>
            </div>

            <div className="kajian-detail-content">
                <div className="kajian-intro">
                    <p className="intro-text">
                        Mengungkap makna mendalam dari surat pembuka Al-Qur'an, yang menjadi jalan menuju rahmat dan hidayah Allah.
                    </p>
                </div>

                <article className="kajian-article">
                    <section className="section">
                        <h2 className="section-title">🔍 Tafsir Surat Al-Fatihah: Jalan Menuju Rahmat Allah</h2>
                        <p className="paragraph">
                            Surat Al-Fatihah adalah surat pembuka Al-Qur'an, yang sering disebut sebagai <em>"Ummul Kitab"</em> (induk kitab). Ia merupakan jalan menuju rahmat dan hidayah Allah.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">1. Makna Ayat 1: <span className="arabic">"الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ"</span></h3>
                        <p className="paragraph">
                            Segala puji bagi Allah, Tuhan semesta alam. Ini adalah pengakuan bahwa semua nikmat berasal dari Allah, dan Dia-lah yang berhak menerima pujian.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">2. Makna Ayat 2: <span className="arabic">"الرَّحْمَٰنِ الرَّحِيمِ"</span></h3>
                        <p className="paragraph">
                            Allah Maha Pengasih, Maha Penyayang. Dua sifat ini menunjukkan kasih sayang Allah yang luas, mencakup seluruh makhluk-Nya.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">3. Makna Ayat 3: <span className="arabic">"مَالِكِ يَوْمِ الدِّينِ"</span></h3>
                        <p className="paragraph">
                            Pemilik hari pembalasan. Ini mengingatkan kita bahwa semua amal akan dihisab, dan hanya Allah yang berhak memberi balasan.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">4. Makna Ayat 4: <span className="arabic">"إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ"</span></h3>
                        <p className="paragraph">
                            Hanya kepada-Mu kami menyembah dan hanya kepada-Mu kami meminta pertolongan. Ini adalah inti ibadah: mengesakan Allah dalam ibadah dan meminta pertolongan hanya kepada-Nya.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">5. Makna Ayat 5: <span className="arabic">"اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ"</span></h3>
                        <p className="paragraph">
                            Tunjukilah kami jalan yang lurus. Jalan yang lurus adalah jalan para nabi, <em>shiddiqin</em>, <em>syuhada</em>, dan orang-orang saleh.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">6. Makna Ayat 6: <span className="arabic">"صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ"</span></h3>
                        <p className="paragraph">
                            Jalan orang-orang yang telah Engkau beri nikmat. Ini termasuk para nabi, <em>shiddiqin</em>, <em>syuhada</em>, dan orang-orang saleh.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">7. Makna Ayat 7: <span className="arabic">"غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ"</span></h3>
                        <p className="paragraph">
                            Bukan jalan orang-orang yang dimurkai atau yang sesat. Ini adalah doa agar terhindar dari jalan yang salah.
                        </p>
                    </section>

                    <section className="section conclusion">
                        <p className="paragraph">
                            Demikianlah makna mendalam dari Surat Al-Fatihah. Semoga kita senantiasa mengamalkannya dalam kehidupan sehari-hari.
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