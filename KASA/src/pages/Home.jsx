import Accordion from '../components/Accordion';
import Banner from '../components/banner';
import Owner from '../components/Owner';
import Rating, { Star } from '../components/Rating';
import { STRING } from '../constant/String';

export default function Home() {
    return (
        <div>
            Home
            <div style={{ with: '100%', height: '163px' }}>
                <Rating rate={4}></Rating>
            </div>
        </div>
    );
}
