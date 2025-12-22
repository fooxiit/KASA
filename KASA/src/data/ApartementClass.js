class Apartment {
    constructor({ id, title, cover, pictures, description, host, rating, location, equipements, tags }) {
        this.id = id;
        this.title = title;
        this.cover = cover;
        this.pictures = pictures;
        this.description = description;
        this.host = deconposeHost(host);
        this.rating = parseInt(rating);
        this.location = location;
        this.equipements = equipements;
        this.tags = tags;
    }
}

function deconposeHost(host) {
    const [name, lastName] = host.name.split(' ');
    return { name, lastName, portrait: host.picture };
}

export default Apartment;
