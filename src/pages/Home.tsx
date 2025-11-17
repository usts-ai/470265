import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ExerciseLibrary from '../components/ExerciseLibrary';
import ProgramBuilder from '../components/ProgramBuilder';
import Features from '../components/Features';
import Pricing from '../components/Pricing';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <ExerciseLibrary />
      <ProgramBuilder />
      <Features />
      <Pricing />
      <Footer />
    </div>
  );
};

export default Home;
