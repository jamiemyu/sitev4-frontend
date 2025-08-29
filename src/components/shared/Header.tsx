import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react'

import './Header.css';

const Header: React.FC = () => {
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    let title = 'Jamie Yu'
    if (location.pathname === '/plans') {
        title = 'Plan Options';
    } else if (location.pathname === '/testimonials') {
        title = 'Testimonials';
    }

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="relative z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
            <div className="flex items-center justify-between px-6 py-4">
                <h2 className="title">{title}</h2>

                {/* Hamburger Button */}
                <button
                    onClick={toggleMenu}
                    className="relative z-50 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50"
                    aria-label="Toggle menu"
                >
                    <div className="menu">
                        {isMenuOpen ? (
                            <X className="menu-button" />
                        ) : (
                            <Menu className="menu-button" />
                        )}
                    </div>
                </button>
            </div>
        </header >
    );
};

export default Header;