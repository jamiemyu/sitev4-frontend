import React, { ReactNode, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PathName } from '../../../components/shared/NavigationModel';
import { EMAIL, INSTAGRAM_URL } from '../coachingContent';

import './CoachingLayout.css';

interface CoachingLayoutProps {
    title: string;
    children: ReactNode;
}

const HOME = PathName.PATH_NAME_COACHING;
const ABOUT = PathName.PATH_NAME_COACHING_ABOUT;

const CoachingLayout: React.FC<CoachingLayoutProps> = ({ title, children }) => {
    const { pathname, hash, key } = useLocation();

    useEffect(() => {
        const previousTitle = document.title;
        document.title = title;
        return () => {
            document.title = previousTitle;
        };
    }, [title]);

    // The router doesn't scroll by itself, so go to the linked section, or to the top of a new page.
    useEffect(() => {
        const section = hash ? document.getElementById(hash.slice(1)) : null;
        if (section) {
            section.scrollIntoView();
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname, hash, key]);

    return (
        <div className="coaching-site">
            <header className="coaching-header">
                <div className="coaching-wrap coaching-header-row">
                    <Link to={HOME} className="coaching-brand">Jamie Yu <span>Run coaching</span></Link>
                    <nav className="coaching-nav" aria-label="Coaching">
                        <Link to={`${HOME}#how`}>How it works</Link>
                        <Link to={`${HOME}#plans`}>Plans</Link>
                        <Link to={ABOUT} aria-current={pathname === ABOUT ? 'page' : undefined}>About</Link>
                        <Link to={`${HOME}#book`} className="coaching-nav-book">Book a call</Link>
                    </nav>
                </div>
            </header>
            <main>{children}</main>
            <footer className="coaching-footer">
                <div className="coaching-wrap coaching-footer-row">
                    <p>© {new Date().getFullYear()} Jamie Yu</p>
                    <div className="coaching-footer-links">
                        <a href={INSTAGRAM_URL}>Instagram</a>
                        <a href={`mailto:${EMAIL}`}>Email</a>
                        <Link to={PathName.PATH_NAME_HOME}>Jamie's main site</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default CoachingLayout;
