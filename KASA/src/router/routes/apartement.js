import ApartementRepository from '../../data/apartmentRepository';
import Apartment from '../../pages/Apartment';

const route = {
    path: 'apartement/:id',
    Component: Apartment,
    loader: loader,
};

async function loader({ request, params }) {
    const { id } = params;
    const apartements = await ApartementRepository.getApartementById(id, request.signals);
    return apartements;
}

export default route;
