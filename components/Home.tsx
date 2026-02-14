import React from 'react';
import Hero from './Hero';
import About from './About';
import PactaDock from './PactaDock';
import BentoGrid from './BentoGrid';
import Vodcast from './Vodcast';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <PactaDock />
      <BentoGrid />
      <Vodcast />
    </>
  );
};

export default Home;