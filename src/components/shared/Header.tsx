import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import NavigationMenu from './NavigationMenu';

import './Header.css';

const Header: React.FC = () => {
    const location = useLocation();

    let title = 'About'
    if (location.pathname === '/plans') {
        title = 'Plan Options';
    } else if (location.pathname === '/contact') {
        title = 'Contact';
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