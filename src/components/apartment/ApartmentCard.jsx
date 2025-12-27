export default function ApartmentCard({ imgSrc, children }) {
    return (
        <div className="apartment-card">
            <img className="apartment-card__img" src={imgSrc} alt={children} />
            <h2 className="apartment-card__title">{children}</h2>
        </div>
    );
}
