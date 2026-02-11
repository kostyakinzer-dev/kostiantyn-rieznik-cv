import React from 'react';
import type { Skill } from '../../types/cv.types';
import { SkillBar } from '../common/SkillBar';

interface SkillsListProps {
  skills: Skill[];
}

export const SkillsList: React.FC<SkillsListProps> = ({ skills }) => {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-[#395a86] mb-4 pb-2 border-b border-[#c8c8c8]">Skills</h2>
        {skills.map((skill, index) => (
          <SkillBar key={index} name={skill.name} level={skill.level} />
        ))}
    </div>
  );
};
