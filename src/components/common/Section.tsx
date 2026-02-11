import React from 'react';

interface SectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ 
  title, 
  children, 
  className = '' 
}) => {
  return (
    <section className={`mb-8 ${className}`}>
      <h2 className="text-2xl font-bold text-[#395a86] text-left mb-4 pb-2 border-b-2 border-gray-300">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
};
