import React, { ReactNode } from 'react';
import Footer from './Footer';
import Header from './Header';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="layout" style={{ fontFamily: `Lexend, "Noto Sans", sans-serif` }}>
      <main className="main-content">
        <Header />
        {children}
        <Footer />
      </main>
    </div>
  );
};

export default Layout;