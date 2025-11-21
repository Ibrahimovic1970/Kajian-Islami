// components/ui/CardKajian.jsx
import React from 'react';
import Link from 'next/link';

const categoryColors = {
    tafsir: '#2E5D4F',
    fiqh: '#6B4E32',
    akhlak: '#8B5E3C',
    sirah: '#4A5D2F',
};

export default function CardKajian({
    title,
    ustadz,
    date,
    duration,
    excerpt,
    category,
    slug,
}) {
    const getPath = () => {
        if (slug.startsWith('tafsir-')) return `/kajian/tafsir/${slug.replace('tafsir-', '')}`;
        if (slug.startsWith('fiqh-')) return `/kajian/fiqh/${slug.replace('fiqh-', '')}`;
        if (slug.startsWith('akhlak-')) return `/kajian/akhlak/${slug.replace('akhlak-', '')}`;
        if (slug.startsWith('sirah-')) return `/kajian/sirah/${slug.replace('sirah-', '')}`;
        return `/kajian/${slug}`;
    };

    return (
        <div className="card-kajian">
            <div
                className="card-kajian__category-badge"
                style={{ backgroundColor: categoryColors[category] }}
            >
                {category.toUpperCase()}
            </div>
            <div className="card-kajian__content">
                <h3 className="card-kajian__title">{title}</h3>
                <div className="card-kajian__meta">
                    <span className="meta-item">👤 {ustadz}</span>
                    <span className="meta-item">🗓️ {date}</span>
                    <span className="meta-item">⏱️ {duration}</span>
                </div>
                <p className="card-kajian__excerpt">{excerpt}</p>
                <Link href={getPath()} className="card-kajian__cta">
                    Selengkapnya →
                </Link>
            </div>
        </div>
    );
}