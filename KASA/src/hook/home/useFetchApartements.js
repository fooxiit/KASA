import ApartementRepository from '../../data/apartmentRepository';
import { useEffect, useState } from 'react';
function useFetchApartments() {
    const [apartments, setApartements] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const abortController = new AbortController();
        async function fetchData() {
            const data = await ApartementRepository.getAllApartements(abortController.signal);
            if (data?.error) {
                setError(data.error);
                setLoading(false);
                return;
            }
            setLoading(false);
            setApartements(data);
        }
        fetchData();
        return () => abortController.abort();
    }, []);
    return { loading, error, apartments };
}

export default useFetchApartments;
