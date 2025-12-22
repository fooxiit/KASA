export default function Owner({ name, lastName, portrai }) {
    return (
        <div className="owner flex flex--centre-item">
            <div className="owner__name flex flex--column flex--end-item">
                <span>{name}</span>
                <span>{lastName}</span>
            </div>
            <img className="owner__portrait" src={portrai} alt={`${name} ${lastName} portrait`} />
        </div>
    );
}
