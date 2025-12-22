import ApartmentService from './apartemementService';
import Apartment from './ApartementClass';

class ApartementRepository {
    constructor() {
        throw new Error("this class con't be instantiated");
    }
    static async getAllApartements(abort) {
        const apartements = await ApartmentService.get(abort);
        if (apartements.error !== false) return { error: true, message: 'error fetching apartements', status: apartements.error };
        return apartements.data.map((apartement) => new Apartment(apartement));
    }

    static async getApartementById(id, abort) {
        const apartement = await ApartmentService.getByid(id, abort);
        if (apartement.error !== false) return { error: true, message: 'error fetching apartement', status: apartement.error };
        return new Apartment(apartement.data);
    }
}

export default ApartementRepository;
