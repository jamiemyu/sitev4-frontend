import React from 'react';
import { useLocation } from 'react-router-dom';
import NavigationMenu from './NavigationMenu';

import './Header.css';

const Header: React.FC = () => {
    const location = useLocation();

    let title = 'Jamie Yu'
    if (location.pathname === '/coaching/plans') {
        title = 'Plan Options';
    } else if (location.pathname === '/coaching/contact') {
        title = 'Contact';
    } else if (location.pathname === '/coaching/about') {
        title = 'About';
    }


    return (
        <header style={{ backgroundColor: 'white' }}>
            <div className="header">
                <h2 className="title">{title}</h2>
                <NavigationMenu currentPageTitle={title} />
            </div>
        </header >
    );
};

export default Header;