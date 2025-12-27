import { redirect } from 'react-router';
import ApartementRepository from '../../data/apartmentRepository';
import Apartment from '../../pages/Apartment';

const route = {
    path: 'apartement/:id',
    Component: Apartment,
    loader: loader,
};

async function loader({ request, params }) {
    const { id } = params;
    const apartement = await ApartementRepository.getApartementById(id, request.signals);
    console.log(apartement.error);
    if (apartement.error) return redirect('/error');
    console.log(apartement);
    return apartement.data;
}

export default route;
