import React from 'react';
import { Layout } from './components/Layout';
import { cvData } from './data/cvData';
import './App.css'

const App: React.FC = () => {
  return <Layout data={cvData} />;
};

export default App;


