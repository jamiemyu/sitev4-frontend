import React from 'react';
import { useNavigation } from '../../hooks/useNavigation';
import { COACHING_PREFIX } from './NavigationModel';

import './Footer.css';

const INSTAGRAM_URL = "http://instagram.com/_u/jamieyufitness";
const renderInstagramSvg = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
        <path
            d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"
        ></path>
    </svg>
);

const Footer: React.FC = () => {
    const { getCurrentPathName }  = useNavigation();

    return getCurrentPathName().startsWith(COACHING_PREFIX) ? (
        <div>
            <footer className="footer">
                <div className="link-button-row">
                    <a href={INSTAGRAM_URL} target="_blank">
                        <div className="footer-content text-raisin-medium" data-icon="InstagramLogo" data-size="24px" data-weight="regular">
                            {renderInstagramSvg()}
                        </div>
                    </a>
                </div>
                <p className="footer-content text-raisin-medium">2025 • Built by Jamie Yu • <a className="text-[var(--color-link)]" href="/">jamieyu.contact</a></p>
            </footer>
        </div>
    ) : null;
};

export default Footer;