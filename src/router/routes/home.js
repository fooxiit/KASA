import { redirect } from 'react-router';
import ApartementRepository from '../../data/apartmentRepository';
import Home from '../../pages/Home';

const route = {
    index: true,
    Component: Home,
    loader: loader,
};

async function loader({ request }) {
    const apartements = await ApartementRepository.getAllApartements(request.signal);
    if (apartements.error) return redirect(`/error/${apartements.status}`);
    return { apartments: apartements.data };
}

export default route;
