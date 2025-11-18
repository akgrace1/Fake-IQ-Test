
import React from 'react';

const Logo: React.FC = () => {
  return (
    <svg
      className="w-16 h-16 text-cyan-400"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v1.2a1 1 0 0 0 .94.99c2.31.13 4.1 2.2 4.1 4.81V14" />
      <path d="M14.5 2a2.5 2.5 0 0 0-2.5 2.5v1.2a1 1 0 0 1-1 .99c-2.31.13-4.1 2.2-4.1 4.81V14" />
      <path d="M12 14v1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v1.5a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 7 20.5V19a2 2 0 0 1 2-2h1a2 2 0 0 0 2-2v-1" />
      <path d="M12 11.5a2.5 2.5 0 0 0-2.5-2.5h-1a2.5 2.5 0 0 1-2.5-2.5V5" />
      <path d="M12 11.5a2.5 2.5 0 0 1 2.5-2.5h1a2.5 2.5 0 0 0 2.5-2.5V5" />
    </svg>
  );
};

export default Logo;
