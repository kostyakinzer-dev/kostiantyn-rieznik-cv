import React from 'react';

interface SkillBarProps {
  name: string;
  level: number;
  maxLevel?: number;
}

export const SkillBar: React.FC<SkillBarProps> = ({ 
  name, 
  level, 
  maxLevel = 5 
}) => {
  return (
    <div className="mb-4 flex justify-between items-center">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-gray-700!">{name}</span>
      </div>
      <div className="flex gap-1">
        {Array.from({ length: maxLevel }).map((_, index) => (
          <div
            key={index}
            className={`size-2.5 rounded-full ${
              index < level ? 'bg-[#395a86]!' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
