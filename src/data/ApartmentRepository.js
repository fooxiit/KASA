import ApartmentService from './ApartemementService';
import Apartment from './ApartementClass';

class ApartementRepository {
    constructor() {
        throw new Error("this class con't be instantiated");
    }
    static async getAllApartements(abort) {
        const apartements = await ApartmentService.get(abort);
        if (apartements.error) return { error: true, message: 'error fetching apartements', status: apartements.status };
        apartements.data = apartements.data.map((apartement) => new Apartment(apartement));
        return apartements;
    }

    static async getApartementById(id, abort) {
        const apartement = await ApartmentService.getByid(id, abort);
        if (apartement.error !== false) return { error: true, message: apartement.status === 404 ? 'apartement not fond' : 'error fetching apartement', status: apartement.status };
        return { data: new Apartment(apartement.data), error: false };
    }
}

export default ApartementRepository;
