import { useLoaderData } from 'react-router';
import Banner from '../components/banner';
import Owner from '../components/Owner';
import Tag from '../components/Tag';
import Rating from '../components/Rating';
import Accordion from '../components/Accordion';
import { STRING } from '../constant/String';
import Carousel from '../components/Carousel';

export default function Apartment() {
    const apartement = useLoaderData();
    return (
        <div className="apartment grid grid--8c">
            <Carousel className={'apartment__carousel'} items={apartement.pictures} />
            <ApartementName location={apartement.location} title={apartement.title} />
            <Owner className="apartment__host" owner={apartement.host} />
            <ApartementTag tags={apartement.tags} />
            <Rating className="apartment__rating" rate={apartement.rating} />
            <ApartementAccordion equipments={apartement.equipments} description={apartement.description} />
        </div>
    );
}

function ApartementName({ title, location }) {
    return (
        <div className="apartment__name">
            <h1>{title}</h1>
            <span>{location}</span>
        </div>
    );
}

function ApartementTag({ tags }) {
    return (
        <div className="apartment__tags flex">
            {tags.map((tag, index) => (
                <Tag key={`tags/${index}`}>{tag}</Tag>
            ))}
        </div>
    );
}

function ApartementAccordion({ description, equipments }) {
    return (
        <div className="apartment__accordion flex flex--space-betweend">
            <Accordion titel={STRING.FR.DESCRIPTION}>{description}</Accordion>
            <Accordion titel={STRING.FR.EQUIPMENT}>
                <ul>
                    {equipments.map((equipment, index) => (
                        <li key={`equipment/${index}`}>{equipment}</li>
                    ))}
                </ul>
            </Accordion>
        </div>
    );
}
