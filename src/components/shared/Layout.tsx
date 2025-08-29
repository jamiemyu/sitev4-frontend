import React, { ReactNode } from 'react';
import Footer from './Footer';
// import Header from './Header';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="layout">
      <main className="main-content">
        {children}
        <Footer />
      </main>
    </div>
  );
};

export default Layout;