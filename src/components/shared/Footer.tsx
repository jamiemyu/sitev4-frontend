import React from 'react';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MailIcon from '@mui/icons-material/Mail';
import { useNavigation } from '../../hooks/useNavigation';
import { COACHING_PREFIX } from './NavigationModel';

import './Footer.css';

const INSTAGRAM_URL = "http://instagram.com/_u/jamieyufitness";
const InstagramButton = () => (
    <a href={INSTAGRAM_URL} target="_blank">
        <div className="footer-content text-raisin-medium" data-icon="InstagramLogo" data-size="24px" data-weight="regular">
            <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                <path
                    d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"
                ></path>
            </svg>
        </div>
    </a>
);
const MAIL_URL = "mailto:jamieminyu@gmail.com";
const MailButton = () => (
    <a href={MAIL_URL} target="_blank">
        <div className="footer-content text-raisin-medium" data-icon="MailLogo" data-size="24px" data-weight="regular">
            <MailIcon />
        </div>
    </a>
);
const LINKEDIN_URL = "http://linkedin.com/in/jamieminyu";
const LinkedInButton = () => (
    <a href={LINKEDIN_URL} target="_blank">
        <div className="footer-content text-raisin-medium" data-icon="LinkedinLogo" data-size="24px" data-weight="regular">
            <LinkedInIcon />
        </div>
    </a>
);
const GITHUB_URL = "http://github.com/jamiemyu";
const GithubButton = () => (
    <a href={GITHUB_URL} target="_blank">
        <div className="footer-content text-raisin-medium" data-icon="GithubLogo" data-size="24px" data-weight="regular">
            <GitHubIcon />
        </div>
    </a>
);

const Footer: React.FC = () => {
    const { getCurrentPathName } = useNavigation();

    const renderCoachingPageButtons = () => {
        return <div className="flex gap-4 items-center">
            <MailButton />
            <InstagramButton />
        </div>
    };
    const renderPersonalPageButtons = () => {
        return <div className="flex gap-4 items-center">
            <MailButton />
            <LinkedInButton />
            <GithubButton />
        </div>
    };

    return (
        <div>
            <footer className="footer">
                <div className="link-button-row">
                    {getCurrentPathName().startsWith(COACHING_PREFIX) ?
                        renderCoachingPageButtons()
                        :
                        renderPersonalPageButtons()
                    }
                </div>
                <p className="footer-content text-raisin-medium">© 2025 Jamie Yu • <a href="/">jamieyu.contact</a></p>
            </footer>
        </div>
    );
};

export default Footer;