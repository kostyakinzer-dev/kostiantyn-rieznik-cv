import React from 'react';
import type { Language } from '../../types/cv.types';
import { SkillBar } from '../common/SkillBar';

interface LanguagesListProps {
  languages: Language[];
}

export const LanguagesList: React.FC<LanguagesListProps> = ({ languages }) => {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-[#395a86] mb-4 pb-2 border-b border-[#c8c8c8]">Language</h2>
      <div>
        {languages.map((language, index) => (
          <SkillBar key={index} name={language.name} level={language.level} />
        ))}
      </div>
    </div>
  );
};
