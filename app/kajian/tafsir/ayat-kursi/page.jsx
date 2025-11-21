// app/kajian/tafsir/ayat-kursi/page.jsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function TafsirAyatKursi() {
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
                <h1 className="kajian-detail-title">Tafsir Ayat Kursi: Keagungan Allah</h1>
                <div className="kajian-detail-meta">
                    <span className="meta-item">👤 Ust. Ahmad Fauzi, Lc.</span>
                    <span className="meta-item">🗓️ 15 Oktober 2025</span>
                    <span className="meta-item">⏱️ 35 menit</span>
                </div>
            </div>

            <div className="kajian-detail-content">
                <div className="kajian-intro">
                    <p className="intro-text">
                        Makna ayat paling agung dalam Al-Qur'an dan manfaat membacanya setiap hari.
                    </p>
                </div>

                <article className="kajian-article">
                    <section className="section">
                        <h2 className="section-title">✨ Tafsir Ayat Kursi: Keagungan Allah</h2>
                        <p className="paragraph">
                            Ayat Kursi adalah ayat paling agung dalam Al-Qur'an. Rasulullah ﷺ bersabda: <em>"Tidak ada ayat dalam Al-Qur'an yang lebih agung dari Ayat Kursi."</em> (HR. Bukhari)
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">1. Makna Ayat 1: <span className="arabic">"اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ"</span></h3>
                        <p className="paragraph">
                            Allah, tidak ada tuhan selain Dia. Ini adalah pengakuan tauhid, bahwa hanya Allah yang berhak disembah.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">2. Makna Ayat 2: <span className="arabic">"الْحَيُّ الْقَيُّومُ"</span></h3>
                        <p className="paragraph">
                            Yang Maha Hidup, Yang Maha Menegakkan. Allah adalah satu-satunya yang hidup abadi dan menegakkan seluruh alam semesta.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">3. Makna Ayat 3: <span className="arabic">"لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ"</span></h3>
                        <p className="paragraph">
                            Tidaklah Dia merasa kantuk dan tidak pula tidur. Ini menunjukkan kekuasaan Allah yang mutlak.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">4. Makna Ayat 4: <span className="arabic">"لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ"</span></h3>
                        <p className="paragraph">
                            Segala sesuatu di langit dan di bumi adalah milik-Nya. Tidak ada yang luput dari pengetahuan dan kekuasaan Allah.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">5. Makna Ayat 5: <span className="arabic">"مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ"</span></h3>
                        <p className="paragraph">
                            Siapa yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya? Ini menunjukkan bahwa hanya Allah yang berhak memberi syafaat.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">6. Makna Ayat 6: <span className="arabic">"يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ"</span></h3>
                        <p className="paragraph">
                            Dia mengetahui apa yang di depan mereka dan apa yang di belakang mereka. Ini menunjukkan pengetahuan Allah yang meliputi segala sesuatu.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">7. Makna Ayat 7: <span className="arabic">"وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ"</span></h3>
                        <p className="paragraph">
                            Para malaikat tidak mengetahui sesuatu pun dari ilmu-Nya kecuali yang Dia kehendaki. Ini menunjukkan bahwa ilmu Allah tidak terbatas.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">8. Makna Ayat 8: <span className="arabic">"وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ"</span></h3>
                        <p className="paragraph">
                            Kursi-Nya meliputi langit dan bumi. Ini menunjukkan kebesaran dan kekuasaan Allah yang tak terbatas.
                        </p>
                    </section>

                    <section className="section">
                        <h3 className="subsection-title">9. Makna Ayat 9: <span className="arabic">"وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ"</span></h3>
                        <p className="paragraph">
                            Dan Dia tidak merasa berat menjaga keduanya, dan Dia Maha Tinggi, Maha Agung. Ini menunjukkan bahwa menjaga alam semesta adalah mudah bagi Allah.
                        </p>
                    </section>

                    <section className="section conclusion">
                        <p className="paragraph">
                            Demikianlah makna mendalam dari Ayat Kursi. Semoga kita senantiasa membacanya setiap hari untuk mendapatkan keberkahan dan perlindungan dari Allah.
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