class ApartmentService {
    constructor() {
        throw new Error("this class con't be instantiated");
    }

    static async get(abort) {
        try {
            const apartmentsRequest = await fetch('/apartments.json', { signal: abort });
            if (apartmentsRequest.ok) {
                const apartements = await apartmentsRequest.json();
                return { error: false, data: apartements };
            } else {
                return { error: true, status: apartmentsRequest.status };
            }
        } catch (err) {
            console.error(err);
            return { error: true, status: 500 };
        }
    }

    static async getByid(id, abort) {
        const apartements = await this.get(abort);
        if (apartements.error) return apartements;
        const apartement = apartements.data.find((apartement) => apartement.id === id);
        if (apartement) return { error: false, data: apartement };
        return { error: true, status: 404 };
    }
}

export default ApartmentService;
