import React from 'react';
import { type ExperienceItem } from '../../types/cv.types';

interface ExperienceCardProps {
  experience: ExperienceItem;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ 
  experience 
}) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="text-lg font-bold text-gray-800">
            {experience.position}
          </h3>
          <p className="text-primary font-medium">
            {experience.company}, {experience.location}
          </p>
        </div>
        <span className="text-sm text-gray-600 whitespace-nowrap ml-4">
          {experience.period}
        </span>
      </div>
      <ul className="list-disc list-inside space-y-1 text-gray-700">
        {experience.responsibilities.map((resp, index) => (
          <li key={index} className="text-sm leading-relaxed">
            {resp}
          </li>
        ))}
      </ul>
    </div>
  );
};
