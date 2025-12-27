export default function Owner({ owner, className = '' }) {
    return (
        <div className={`owner flex flex--centre-item ${className}`}>
            <div className="owner__name flex flex--column flex--end-item">
                <span>{owner.name}</span>
                <span>{owner.lastName}</span>
            </div>
            <img className="owner__portrait" src={owner.portrait} alt={`${owner.name} ${owner.lastName} portrait`} />
        </div>
    );
}
