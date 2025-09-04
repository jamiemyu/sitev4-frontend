import React, { useState } from 'react';
import { useNavigation } from '../../hooks/useNavigation';
import { Home, Mail, NotebookPen, Menu, X } from 'lucide-react';

import './NavigationMenu.css';

interface NavigationMenuProps {
    currentPageTitle: string;
}


const NavigationMenu: React.FC<NavigationMenuProps> = ({ currentPageTitle }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [, setCurrentPageTitle] = useState('About');
    const { navigateToPage }  = useNavigation();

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
            <button onClick={toggleMenu} className=" button" aria-label="Toggle menu">
                <div className="menu">
                    {isMenuOpen ? (
                        <X className="button-icon" />
                    ) : (
                        <Menu className="button-icon" />
                    )}
                </div>
            </button>
        );
    }

    const menuItems = [
        { name: 'About', icon: Home, color: 'text-burnt-orange' },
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
                                    className={`button w-full flex items-center space-x-4 px-4 py-4 rounded-xl transition-all duration-300 hover:bg-white/10 group ${currentPageTitle === item.name ? 'bg-white/20 shadow-lg' : ''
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
                                        <div className="ml-auto w-2 h-2 bg-purple-light rounded-full"></div>
                                    )}
                                </button>
                            );
                        })}
                    </nav>
                </div>
            </div>
        </div>
    );
};

export default NavigationMenu;