import React from 'react';
import { User, Mail, Phone, Home, Calendar, Github } from 'lucide-react';
import type { PersonalInfo } from '../../types/cv.types';

interface ContactInfoProps {
  info: PersonalInfo;
}

export const ContactInfo: React.FC<ContactInfoProps> = ({ info }) => {
  const contacts = [
    { icon: User, value: info.name, label: 'Name' },
    { icon: Mail, value: info.email, label: 'Email' },
    { icon: Phone, value: info.phone, label: 'Phone' },
    { icon: Home, value: info.location, label: 'Location' },
    { icon: Calendar, value: info.birthDate, label: 'Birth' },
    { icon: Github, value: info.github, label: 'GitHub' },
  ];

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-[#395a86] mb-4 pb-2 border-b border-[#c8c8c8]">Personal Information</h2>
      <div className="space-y-3">
        {contacts.map((contact, index) => (
          <div key={index} className="flex items-center text-gray-700">
            <contact.icon className="w-5 h-5 mr-3 shrink-0" />
            <span className="text-sm break-all">{contact.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
