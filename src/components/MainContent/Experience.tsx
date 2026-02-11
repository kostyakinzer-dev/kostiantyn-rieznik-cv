import React from 'react';
import type { ExperienceItem } from '../../types/cv.types';
import { Section } from '../common/Section';
import { ExperienceCard } from '../common/ExperienceCard';

interface ExperienceProps {
  experiences: ExperienceItem[];
}

export const Experience: React.FC<ExperienceProps> = ({ experiences }) => {
  return (
    <Section title="Experience">
      {experiences.map((exp, index) => (
        <ExperienceCard key={index} experience={exp} />
      ))}
    </Section>
  );
};
