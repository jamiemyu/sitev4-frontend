import React, { useState } from 'react';
import { useNavigation } from '../../hooks/useNavigation';
import { PageName } from '../../components/shared/NavigationModel';
import { ChevronRight, Mail, Medal, ScrollText } from 'lucide-react';

const Home: React.FC = () => {
  const [, setCurrentPageTitle] = useState('Jamie Yu');
  const { navigateToPage } = useNavigation();

  const handleNavigation = (pageName: string) => {
    setCurrentPageTitle(pageName);
    navigateToPage(pageName);
  };

  const homeItems = [
    { name: 'Resume', pageName: PageName.PAGE_NAME_RESUME, icon: ScrollText, color: 'text-burnt-orange' },
    { name: 'Coaching', pageName: PageName.PAGE_NAME_ABOUT, icon: Medal, color: 'text-green' },
    // TODO - Implement contact form.
    // { name: 'Contact', icon: Mail, color: 'text-blue' },
  ];

  return (
    <div className="home-page">
      <p>Hi! Welcome to my personal site.</p>
      <div className="space-y-4 p-8">
        {homeItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <button key={item.name}
              onClick={() => handleNavigation(item.pageName)}
              className="flex items-center justify-between w-full bg-white shadow-md rounded-lg p-5 border border-raisin-light/50 hover:bg-raisin-light/30 transition-colors duration-200 ease-in-out">
              <div className="flex items-center gap-4">
                <IconComponent className={`w-5 h-5 ${item.color} group-hover:scale-110 transition-transform duration-200`} />
                <p className="text-lg font-medium text-[var(--color-primary)]">{item.name}</p>
              </div>
              <ChevronRight className="text-[var(--color-primary)]"/>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Home;