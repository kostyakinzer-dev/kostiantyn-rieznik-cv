import React from 'react';
import type { CVData } from '../types/cv.types';
import { PersonalInfo } from './SideBar/PersonalInfo'
import { ContactInfo } from './SideBar/ContactInfo'
import { SkillsList } from './SideBar/SkillsList';
import { LanguagesList } from './SideBar/LanguagesList';
import { Profile } from './MainContent/Profile';
import { Experience } from './MainContent/Experience';
import { Education } from './MainContent/Education';

interface LayoutProps {
  data: CVData;
}

export const Layout: React.FC<LayoutProps> = ({ data }) => {
  return (
    <div className="min-h-screen bg-gray-400 py-8 px-4">
      <div className="max-w-7xl mx-auto bg-white shadow-2xl rounded-lg">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          {/* Sidebar */}
          <aside className="bg-[#f5f7f9] text-gray-700 p-8 pb-20 relative">
            {/* Decorative wave */}
            <div className="absolute top-0 left-0 right-0 h-38 bg-[#395a86] rounded-b-[50%]" />
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#395a86] rounded-t-[50%]"><span className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 text-gray-400 text-sm"> © Kostiantyn Rieznik</span></div>
            <PersonalInfo info={data.personalInfo} />
            <ContactInfo info={data.personalInfo} />
            <SkillsList skills={data.skills} />
            <LanguagesList languages={data.languages} />
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-2 p-8 lg:p-12">
            <Profile content={data.profile} />
            <Experience experiences={data.experience} />
            <Education education={data.education} />

            {/* Footer */}
            {/* <footer className="text-center text-gray-400 text-sm">
              © Kostiantyn Rieznik
            </footer> */}
          </main>
        </div>
      </div>
    </div>
  );
};
