import { STRING } from '../../constant/String';
import Layout from '../Layout';
import homeRoute from './home';
import aboutRoute from './about';
import errorRoute from './error';
import apartmentRoute from './apartement';

export const routeLink = [
    {
        titel: STRING.FR.LINKS[1],
        path: '/',
    },
    {
        titel: STRING.FR.LINKS[2],
        path: '/about',
    },
];

const routes = [
    {
        path: '/',
        Component: Layout,
        children: [homeRoute, aboutRoute, errorRoute, apartmentRoute],
    },
];

export default routes;
