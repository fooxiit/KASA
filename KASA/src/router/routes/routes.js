import { STRING } from '../../constant/String';
import About from '../../pages/About';
import Apartment from '../../pages/Apartment';
import Home from '../../pages/Home';
import NotFound from '../../pages/NotFound';
import Layout from '../Layout';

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
        children: [
            { index: true, Component: Home },
            {
                path: 'about',
                Component: About,
            },
            {
                path: 'not-found',
                Component: NotFound,
            },
            {
                path: 'apartement/:id',
                Component: Apartment,
            },
        ],
    },
];

export default routes;
