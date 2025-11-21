// components/ui/CardArtikel.jsx
import React from 'react';
import Link from 'next/link';

const categoryColors = {
    tafsir: '#2E5D4F',
    fiqh: '#6B4E32',
    akhlak: '#8B5E3C',
    sirah: '#4A5D2F',
    dakwah: '#5D4E8B',
};

export default function CardArtikel({
    title,
    author,
    date,
    readTime,
    excerpt,
    category,
    slug,
}) {
    return (
        <div className="card-artikel">
            {/* Category Badge */}
            <div
                className="card-artikel__category"
                style={{ backgroundColor: categoryColors[category] }}
            >
                {category.toUpperCase()}
            </div>

            {/* Content */}
            <div className="card-artikel__content">
                <h3 className="card-artikel__title">{title}</h3>

                {/* Meta Info */}
                <div className="card-artikel__meta">
                    <span className="meta-item">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4Zm-1-1h1v1h-1v-1Z" />
                        </svg>
                        {author}
                    </span>
                    <span className="meta-item">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5ZM1 5v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V5ZM2 1h12v2H2Z" />
                        </svg>
                        {date}
                    </span>
                    <span className="meta-item">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M8 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9ZM8 0a6 6 0 1 0 0 12A6 6 0 0 0 8 0Z" />
                        </svg>
                        {readTime}
                    </span>
                </div>

                {/* Excerpt */}
                <p className="card-artikel__excerpt">{excerpt}</p>

                {/* Read More Button */}
                <Link href={`/artikel/${slug}`} className="card-artikel__read-more">
                    Selengkapnya →
                </Link>
            </div>
        </div>
    );
}