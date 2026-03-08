import React from 'react';
import Navbar from './components/navbar';
import Hero from './components/hero';
import Features from './components/features';
import './App.css';

function App() {
  return (
    <div className="main-wrapper">
      <Navbar />
      <Hero />
      <Features />
    </div>
  );
}

export default App;