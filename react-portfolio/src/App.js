import React from 'react';
import {Routes, Route} from "react-router-dom";
import Header from "./components/Header"
import Home from "./components/Home"
import AboutMe from "./components/About"
import RecentProjects from './components/RecentProjects'
import Resume from "./components/Resume"
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recent" element={<RecentProjects />} />
        <Route path="/about" element={<AboutMe />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>
    </div>
  );
}

export default App;
