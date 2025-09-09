import React from 'react';
import { InlineWidget } from "react-calendly";

const Contact: React.FC = () => {
  return (
    <div className="bg-[var(--color-background)]">
      <InlineWidget url="https://calendly.com/jamieminyu/30min"
        styles={{ height: '900px' }}
        pageSettings={{
          hideEventTypeDetails: false,
          hideLandingPageDetails: false,
        }} />
    </div>
  );
};

export default Contact;