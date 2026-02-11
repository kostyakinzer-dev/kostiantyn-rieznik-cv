import React from 'react';
import type { EducationItem } from '../../types/cv.types';
import { Section } from '../common/Section';

interface EducationProps {
  education: EducationItem[];
}

export const Education: React.FC<EducationProps> = ({ education }) => {
  return (
    <Section title="Education">
      {education.map((edu, index) => (
        <div key={index} className="mb-6">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-lg font-bold text-gray-800">{edu.degree}</h3>
              <p className="text-primary font-medium">
                {edu.institution}, {edu.location}
              </p>
            </div>
            <span className="text-sm text-gray-600 whitespace-nowrap ml-4">
              {edu.period}
            </span>
          </div>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            {edu.details.map((detail, idx) => (
              <li key={idx} className="text-sm leading-relaxed">
                {detail}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  );
};
