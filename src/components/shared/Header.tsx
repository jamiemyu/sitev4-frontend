import React from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigation } from '../../hooks/useNavigation'
import NavigationMenu from './NavigationMenu';

import './Header.css';

const Header: React.FC = () => {
    const location = useLocation();
    const { getPageNameFromPath } = useNavigation();
    const title = getPageNameFromPath(location.pathname);

    return (
        <header style={{ backgroundColor: 'white' }}>
            <div className="header">
                <h2 className="title text-raisin-medium">{title}</h2>
                <NavigationMenu currentPageTitle={title} />
            </div>
        </header >
    );
};

export default Header;