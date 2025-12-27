import Accordion from '../components/Accordion';
import Banner from '../components/Banner';
import { STRING } from '../constant/String';

export default function About() {
    const aboutArray = [];
    for (const key in STRING.FR.ABOUT) {
        const currentAbout = STRING.FR.ABOUT[key];
        aboutArray.push(
            <Accordion key={currentAbout.TITLE} titel={currentAbout.TITLE}>
                {currentAbout.TEXT}
            </Accordion>
        );
    }
    return (
        <div className="about">
            <Banner className="about__banner" classModifier={['fade-light']} img={{ src: '/wallpapper 2.png' }} />
            <div className="about__accordion flex flex--column">{aboutArray}</div>
        </div>
    );
}
