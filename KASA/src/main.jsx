import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './sass/style.scss';
import { createBrowserRouter, RouterProvider } from 'react-router';
import routes from './router/routes/routes.js';

const router = createBrowserRouter(routes);

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
);
