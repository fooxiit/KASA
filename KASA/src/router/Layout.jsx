import { Outlet } from 'react-router';
import Footer from '../components/Footer';
import Header from '../components/header/Header';

export default function Layout() {
    return (
        <div className="layout flex flex--column">
            <Header />
            <div className="layout__body">
                <Outlet />
            </div>
            <Footer />
        </div>
    );
}
