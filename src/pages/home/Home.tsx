import React, { useState } from 'react';
import { useNavigation } from '../../hooks/useNavigation';
import { MainMenuItems, PageName } from '../../components/shared/NavigationModel';
import { ChevronRight } from 'lucide-react';

const Home: React.FC = () => {
  const [, setCurrentPageTitle] = useState('Jamie Yu');
  const { navigateToPage } = useNavigation();

  const handleNavigation = (pageName: string) => {
    setCurrentPageTitle(pageName);
    navigateToPage(pageName);
  };

  return (
    <div className="home-page">
      { /** About me */}
      <div className="px-10">
        <h1 className="text-5xl font-bold">Jamie Yu</h1>
        <h3 className="text-xl font-medium p-2">Engineer & Coach</h3>
        <p className="p-2">
          I'm a problem-solver who cares deeply about connecting with people and helping them reach their goals. At work, you'll find me collaborating with teams, trying out new technologies, and shipping code. In my free time, I'm developing my run coaching business.
        </p>
      </div>
      { /** Page links */}
      <div className="space-y-4 p-8">
        {MainMenuItems.filter((item) => item.pageName !== PageName.PAGE_NAME_HOME).map((item) => {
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