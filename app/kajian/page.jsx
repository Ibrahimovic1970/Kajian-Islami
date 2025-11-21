// app/kajian/page.jsx
'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CardKajian from '@/components/ui/CardKajian';
import { allKajian } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

export default function KajianPage() {
    const gridRef = useRef(null);

    useEffect(() => {
        if (gridRef.current) {
            gsap.from(gridRef.current.children, {
                y: 30,
                opacity: 1,
                duration: 0.6,
                stagger: 0.08,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: 'top 90%',
                }
            });
        }
    }, []);

    return (
        <div className="kajian-list-page">
            <div className="page-header">
                <h1 className="page-title">Semua Kajian</h1>
                <p className="page-subtitle">
                    Kumpulan kajian mendalam dari para ulama terpercaya, tersusun rapi berdasarkan tema.
                </p>
            </div>
            <div ref={gridRef} className="kajian-grid">
                {allKajian.map((kajian, i) => (
                    <CardKajian key={i} {...kajian} />
                ))}
            </div>
        </div>
    );
}