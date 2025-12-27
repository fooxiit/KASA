import { useMemo } from 'react';

export default function Rating({ rate, className = '' }) {
    const rateAray = useMemo(
        () =>
            Array(5)
                .fill(null)
                .map((v, index) => {
                    if (index < rate) return <Star key={index} active={true} />;
                    return <Star key={index} active={false} />;
                }),
        [rate]
    );
    return <div className={`rating flex ${className}`}>{rateAray}</div>;
}

export function Star({ active }) {
    return (
        <i className={`rating__star icon ${active ? 'rating__star--active' : ''}`}>
            <img src="/star.svg" alt="star" />
        </i>
    );
}
