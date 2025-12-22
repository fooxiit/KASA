import { Link } from 'react-router';
import ApartmentCard from '../components/apartment/ApartmentCard';
import Banner from '../components/banner';
import { STRING } from '../constant/String';
import useFetchApartments from '../hook/home/useFetchApartements';

export default function Home() {
    const { apartments, loading } = useFetchApartments();
    return (
        <div className="home flex flex--column">
            <section className="home__banner">
                <Banner img={{ src: '/wallpapper 1.png' }} classModifier={['shadow', 'fade']}>
                    {STRING.FR.TITLE}
                </Banner>
            </section>
            <Apartements apartments={apartments} loading={loading} />
        </div>
    );
}
function Apartements({ apartments, loading }) {
    if (loading)
        return (
            <section className="home__apartments">
                <div>loading</div>
            </section>
        );
    return (
        <section className="home__apartments flex flex--wrap flex--centre-content">
            {apartments.map((apartment) => (
                <Link to={`/apartement/${apartment.id}`}>
                    <ApartmentCard key={apartment.id} imgSrc={apartment.cover}>
                        {apartment.title}
                    </ApartmentCard>
                </Link>
            ))}
        </section>
    );
}
