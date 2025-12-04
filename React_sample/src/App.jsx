import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import AboutMe from './components/AboutMe';
import Form from './components/Form';
import { DataProvider } from './DataContext';
import './App.css';

function App() {
  return (
    <DataProvider>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/form" element={<Form />} />
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </DataProvider>
  );
}

export default App;

 