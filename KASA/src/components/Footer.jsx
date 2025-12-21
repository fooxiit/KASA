import { STRING } from '../constant/String';

export default function Footer() {
    return (
        <footer>
            <img src="/LOGO_white.svg" alt="logo" />
            <span>{STRING.FR.COPYRIGHT}</span>
        </footer>
    );
}
