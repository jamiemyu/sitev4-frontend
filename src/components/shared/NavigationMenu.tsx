import React, { useState } from 'react';
import { useNavigation } from '../../hooks/useNavigation';
import { BookUser, Undo2, Mail, Menu, NotebookPen, X } from 'lucide-react';
import { PageName } from './NavigationModel';

import './NavigationMenu.css';

interface NavigationMenuProps {
    currentPageTitle: string;
}

const NavigationMenu: React.FC<NavigationMenuProps> = ({ currentPageTitle }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [, setCurrentPageTitle] = useState('About');
    const { navigateToPage } = useNavigation();

    const handleNavigation = (pageName: string) => {
        setCurrentPageTitle(pageName);
        navigateToPage(pageName);
        setIsMenuOpen(false); // Close menu after navigation
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const renderMenuButton = () => {
        return (
            <button onClick={toggleMenu} className={`button hover:bg-raisin-dark/10 hover:border-raisin-light/60 ring-purple-100 ${isMenuOpen ? 'bg-purple-300/20' : 'bg-raisin-light/20'}`} aria-label="Toggle menu">
                <div className="menu">
                    {isMenuOpen ? (
                        <X className="text-purple-100/80" />
                    ) : (
                        <Menu className="text-raisin-medium" />
                    )}
                </div>
            </button>
        );
    }

    const menuItems = [
        { name: 'About', icon: BookUser, color: 'text-burnt-orange' },
        { name: 'Plan Options', icon: NotebookPen, color: 'text-green' },
        { name: 'Contact', icon: Mail, color: 'text-blue' },
    ];

    return (
        <div>
            {/* Button */}
            {renderMenuButton()}

            {/* Overlay */}
            {isMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 transition-opacity duration-300"
                    onClick={() => setIsMenuOpen(false)}
                />
            )}

            {/* Panel */}
            <div className={`panel ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="pt-20 px-6">
                    {/* Navigation Items */}
                    <nav className="space-y-2 p-6">
                        {menuItems.map((item, index) => {
                            const IconComponent = item.icon;
                            return (
                                <button
                                    key={item.name}
                                    onClick={() => handleNavigation(item.name)}
                                    className={`w-full flex items-center space-x-4 px-4 py-4 rounded-xl transition-all duration-300 hover:bg-purple-200/10 group hover:border-purple-100/60 ${currentPageTitle === item.name ? 'bg-purple-200/30 shadow-lg' : 'bg-purple-300/20 shadow-lg'
                                        }`}
                                    style={{
                                        animationDelay: `${index * 50}ms`
                                    }}
                                >
                                    <IconComponent className={`w-5 h-5 ${item.color} group-hover:scale-110 transition-transform duration-200`} />
                                    <span className="text-white font-medium group-hover:translate-x-1 transition-transform duration-200">
                                        {item.name}
                                    </span>
                                    {currentPageTitle === item.name && (
                                        <div className="ml-auto w-2 h-2 bg-purple-100 rounded-full"></div>
                                    )}
                                </button>
                            );
                        })}
                        {/* Return to home */}
                        <button className="w-full flex items-center space-x-4 px-4 py-4 transition-all duration-300 text-purple-100/60 hover:text-purple-100"
                            onClick={() => handleNavigation(PageName.PAGE_NAME_HOME)}>
                            <Undo2 />
                            <h2>Return to Jamie's main site</h2>
                        </button>
                    </nav>

                </div>
            </div>
        </div>
    );
};

export default NavigationMenu;