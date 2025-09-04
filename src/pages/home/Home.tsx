import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="home-page">
      <h1>Welcome to Home Page</h1>
      <div className="space-y-4 p-8">
        <a className="flex items-center justify-between bg-white shadow-md rounded-lg p-5 border border-purple-100 hover:bg-purple-100 transition-colors duration-200 ease-in-out" href="#">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-[var(--primary-color)]">description</span>
            <p className="text-lg font-medium text-[var(--text-primary)]">Resume</p>
          </div>
          <span className="material-symbols-outlined text-[var(--text-secondary)]">arrow_forward_ios</span>
        </a>
        <a className="flex items-center justify-between bg-white shadow-md rounded-lg p-5 border border-purple-100 hover:bg-purple-100 transition-colors duration-200 ease-in-out" href="#">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-[var(--primary-color)]">school</span>
            <p className="text-lg font-medium text-[var(--text-primary)]">Coaching Site</p>
          </div>
          <span className="material-symbols-outlined text-[var(--text-secondary)]">arrow_forward_ios</span>
        </a>
        <a className="flex items-center justify-between bg-white shadow-md rounded-lg p-5 border border-purple-200 hover:bg-purple-100 transition-colors duration-200 ease-in-out" href="#">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-[var(--primary-color)]">mail</span>
            <p className="text-lg font-medium text-[var(--text-primary)]">Contact</p>
          </div>
          <span className="material-symbols-outlined text-[var(--text-secondary)]">arrow_forward_ios</span>
        </a>
      </div>
    </div>
  );
};

export default Home;