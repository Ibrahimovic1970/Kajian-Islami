// app/page.jsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CardKajian from '@/components/ui/CardKajian';
import { featuredKajian } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
    const heroRef = useRef(null);
    const gridRef = useRef(null);

    useEffect(() => {
        if (heroRef.current) {
            const q = gsap.utils.selector(heroRef);
            gsap.to(q('.floating-ayah'), {
                y: -20,
                rotate: 0.3,
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                }
            });
        }

        if (gridRef.current) {
            gsap.from(gridRef.current.children, {
                y: 30,
                opacity: 1,
                duration: 0.7,
                stagger: 0.08,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: 'top 90%',
                }
            });
        }

        return () => ScrollTrigger.getAll().forEach(t => t.kill());
    }, []);

    return (
        <div>
            <section ref={heroRef} className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Ilmu yang Bermanfaat<br />
                        <span className="highlight">Hidupkan Hati, Tenangkan Jiwa</span>
                    </h1>
                    <p className="hero-subtitle">
                        Kajian mendalam, artikel dakwah, dan khutbah yang disampaikan oleh para ulama terpercaya.
                    </p>
                    <div className="floating-ayah">
                        <span className="arabic">وَقُل رَّبِّ زِدْنِي عِلْمًا</span>
                        <span className="translation">"Dan katakanlah: Ya Rabbku, tambahkanlah kepadaku ilmu." (QS Thaha: 114)</span>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="section-header">
                    <h2 className="section-title">Kajian Terbaru</h2>
                    <p className="section-subtitle">Ilmu yang bermanfaat untuk kehidupan dunia dan akhirat</p>
                </div>
                <div ref={gridRef} className="kajian-grid">
                    {featuredKajian.map((kajian, i) => (
                        <CardKajian key={i} {...kajian} />
                    ))}
                </div>
            </section>
        </div>
    );
}