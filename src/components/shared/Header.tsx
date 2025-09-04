import React from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigation } from '../../hooks/useNavigation'
import { COACHING_PREFIX } from './NavigationModel';
import NavigationMenu from './NavigationMenu';

import './Header.css';

const Header: React.FC = () => {
    const location = useLocation();
    const { getCurrentPathName, getPageNameFromPath } = useNavigation();
    const title = getPageNameFromPath(location.pathname);

    return (
        <header >
            <div className="header">
                <h2 className="title text-raisin-medium">{title}</h2>
                {getCurrentPathName().startsWith(COACHING_PREFIX) ?
                <NavigationMenu currentPageTitle={title} />
                : null}
            </div>
        </header >
    );
};

export default Header;