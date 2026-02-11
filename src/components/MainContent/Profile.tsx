import React from 'react';
import { Section } from '../common/Section';

interface ProfileProps {
  content: string;
}

export const Profile: React.FC<ProfileProps> = ({ content }) => {
  return (
    <Section title="Profile">
      <p className="text-gray-700 leading-relaxed">{content}</p>
    </Section>
  );
};
