import { routeLink } from '../../router/routes/routes';
import { NavLink } from 'react-router';

export default function NavBar() {
    return (
        <div className="nav-bar">
            {routeLink.map((route) => (
                <NavLink key={route.titel} to={route.path} className={({ isActive, isPending }) => 'nav-bar__link ' + linkisActive({ isActive, isPending })}>
                    {route.titel}
                </NavLink>
            ))}
        </div>
    );
}

function linkisActive({ isActive, isPending }) {
    console.log(isActive, isPending);
    if (isPending) return 'nav-bar__link--pending';
    if (isActive) return 'nav-bar__link--active';
    return '';
}
