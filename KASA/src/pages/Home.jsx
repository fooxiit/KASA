import { Link, useLoaderData } from 'react-router';
import ApartmentCard from '../components/apartment/ApartmentCard';
import Banner from '../components/banner';
import { STRING } from '../constant/String';

export default function Home() {
    const { apartments } = useLoaderData();
    return (
        <div className="home flex flex--column">
            <section className="home__banner">
                <Banner img={{ src: '/wallpapper 1.png' }} classModifier={['shadow', 'fade']}>
                    {STRING.FR.TITLE}
                </Banner>
            </section>
            <Apartements apartments={apartments} />
        </div>
    );
}
function Apartements({ apartments }) {
    return (
        <section className="home__apartments flex flex--wrap flex--centre-content">
            {apartments.map((apartment) => (
                <Link key={apartment.id} to={`/apartement/${apartment.id}`}>
                    <ApartmentCard imgSrc={apartment.cover}>{apartment.title}</ApartmentCard>
                </Link>
            ))}
        </section>
    );
}
