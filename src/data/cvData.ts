import {type CVData } from '../types/cv.types';

export const cvData: CVData = {
  personalInfo: {
    name: 'Rieznik Kostiantyn',
    title: 'Frontend Developer / React Developer',
    photo: '/kostiantyn_rieznik.jpg',
    email: 'kostyakinzer@gmail.com',
    phone: '+380950230718',
    location: 'Ukraine, Dnipro',
    birthDate: '28 July 1983',
    github: 'github.com/kostyakinzer-dev',
  },
  profile: `Software Engineer with 9+ years of professional experience as a Frontend Developer, specializing in building efficient and user-friendly web applications. Proficient in React and its ecosystem, including Redux, React Query, JavaScript, TypeScript. Additional experience with technology NodeJS, NestJS, NextJS, ExpressJS. 
 4+ years of dedicated experience as a React Developer, delivering high-quality, scalable, and maintainable solutions.  
 Strong analytical and problem-solving skills, with a proven ability to collaborate effectively within teams.  
  Recognized for being an efficient and collaborative team player, consistently contributing to project success.`,
  experience: [
    {
      position: 'Software Engineer',
      company: 'Epam',
      location: 'Dnipro',
      period: 'Sep 2016 - Present',
      responsibilities: [
        'Developed more than 10 WebApps for clients from various industries using React, Redux, JavaScript, TypeScript, NodeJS.',
        'Participated in discussions related to APIs contract defining',
        'Created UI components using ReactJS, component architecture, and best practices to ensure maintainability and scalability.',
        'Wrote unit test using Jest, Vitest + React Testing Library to ensure code quality and reliability.',
        'Reviewed code of other developers, made sure code was written in proper manner, provided constructive feedback to improve code quality and maintainability.',
        'Participated in troubleshooting sessions',
        'Wrote code in maintainable and readable manner, following best practices and coding standards.'
      ],
    },
    {
      position: 'Software Engineer',
      company: 'LLC AV Metal Group',
      location: 'Dnipro',
      period: 'Sep 2012 - Aug 2016',
      responsibilities: [
        'Development of new functionality and support of current software in the 1C CRM system, which is used for sales management and customer relationship management.'
      ],
    },
    {
      position: 'Embedded Software Engineer',
      company: 'LLC EnergoMera',
      location: 'Dnipro',
      period: 'Jul 2010 - Mar 2012',
      responsibilities: [
        'Development of software for devices for metering the flow of various liquid and vaporous substances.',
        'Development of devices based on mid-range microcontrollers from Microchip and Atmel.',
        'Programming languages used: MPASM, AVRASM2, C++.',
      ],
    },
    {
      position: 'Software Engineer',
      company: 'LLC Championer',
      location: 'Dnipro',
      period: 'Dec 2007 - Mar 2009',
      responsibilities: [
        'Development of software for automated collection of slot machine profitability statistics, automated cash collection for slot machines, and bookkeeping.',
        'Software development tools: Borland Delphi, Interbase, Excel, 1C',
      ],
    },
  ],
  education: [
    {
      degree: 'Master of Computer Science',
      institution: 'NATIONAL MINING UNIVERSITY',
      location: 'Dnipro',
      period: '2002 - 2007',
      details: [
        'Specialty: "Automated Systems Software".',
      ],
    },
  ],
  skills: [
    { name: 'ReactJS', level: 4 },
    { name: 'Redux', level: 4 },
    { name: 'JavaScript', level: 4 },
    { name: 'TypeScript', level: 3 },
    { name: 'NodeJS', level: 2 },
    { name: 'NextJS', level: 2 },
    { name: 'Tailwind CSS', level: 3 },
  ],
  languages: [
    { name: 'Ukrain', level: 5 },
    { name: 'English', level: 3 },
    { name: 'Russian', level: 4 },
  ],
};
