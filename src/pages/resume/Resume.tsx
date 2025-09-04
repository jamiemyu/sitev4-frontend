import React from 'react';
import ReactMarkdown from 'react-markdown';
import resume from '../../assets/resume.md';

import './Resume.css';

const Resume: React.FC = () => {
  return (
    <div className="markdown p-4 text-[var(--color-secondary)]">
      <ReactMarkdown children={resume}/>
    </div>
  );
};

export default Resume;