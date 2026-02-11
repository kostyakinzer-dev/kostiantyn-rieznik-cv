import React from 'react';
import type { PersonalInfo as PersonalInfoType } from '../../types/cv.types';

interface PersonalInfoProps {
  info: PersonalInfoType;
}

export const PersonalInfo: React.FC<PersonalInfoProps> = ({ info }) => {
  return (
    <div className="text-center relative mb-8">
      <h1 className="text-2xl font-bold text-white mb-6">{info.name}</h1>
      <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg">
        <img
          src={info.photo}
          alt={info.name}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};
