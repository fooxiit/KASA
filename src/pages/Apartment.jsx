import { useLoaderData } from 'react-router';
import Banner from '../components/banner';
import Owner from '../components/Owner';
import Tag from '../components/Tag';
import Rating from '../components/Rating';
import Accordion from '../components/Accordion';

export default function Apartment() {
    const apartement = useLoaderData();
    return (
        <div className="apartment">
            <Banner img={{ src: apartement.cover }} />
            <ApartementInfo apartement={apartement} />
        </div>
    );
}

function ApartementInfo({ apartement }) {
    return (
        <section>
            <div>
                <h1>{apartement.title}</h1>
                <span>{apartement.location}</span>
            </div>
            <Owner owner={apartement.host} />
            <ApartementTag tags={apartement.tags} />
            <Rating rate={apartement.rating} />
        </section>
    );
}

function ApartementTag({ tags }) {
    return (
        <div>
            {tags.map((tag) => (
                <Tag>{tag}</Tag>
            ))}
        </div>
    );
}

function ApartementAccordion({ description, equipments }) {
    return (
        <div>
            <Accordion></Accordion>
        </div>
    );
}
