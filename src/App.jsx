import { ThemeProvider } from "styled-components";
import { useEffect, useState } from "react";
import { darkTheme, lightTheme } from './utils/Themes.js'
import Navbar from "./components/Navbar";
import './App.css';
import { BrowserRouter as Router } from 'react-router-dom';
import HeroSection from "./components/HeroSection";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Certifications from "./components/Certifications";
import Experience from "./components/Experience";
import Education from "./components/Education";
import ProjectDetails from "./components/ProjectDetails";
import styled from "styled-components";

const Body = styled.div`
  background-color: ${({ theme }) => theme.bg};
  width: 100%;
  overflow-x: hidden;
`

const Wrapper = styled.div`
  background: linear-gradient(38.73deg, rgba(204, 0, 187, 0.15) 0%, rgba(201, 32, 184, 0) 50%), linear-gradient(141.27deg, rgba(0, 70, 209, 0) 50%, rgba(0, 70, 209, 0.15) 100%);
  width: 100%;
  clip-path: polygon(0 0, 100% 0, 100% 100%,30% 98%, 0 100%);
`
const getInitialMode = () => {
  try {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') return stored;
  } catch (e) {
    // localStorage unavailable: fall through to the default
  }
  return 'dark';
};

function App() {
  const [mode, setMode] = useState(getInitialMode);
  const [openModal, setOpenModal] = useState({ state: false, project: null });
  const theme = mode === 'dark' ? darkTheme : lightTheme;

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', mode);
    root.style.colorScheme = mode;
    root.style.backgroundColor = theme.bg;
    try {
      localStorage.setItem('theme', mode);
    } catch (e) {
      // storage blocked: the choice just will not persist
    }
  }, [mode, theme.bg]);

  const toggleTheme = () => setMode((current) => (current === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeProvider theme={theme}>
      <Router >
        <Navbar mode={mode} onToggleTheme={toggleTheme} />
        <Body>
          <HeroSection />
          <Wrapper>
            <Skills />
            <Experience />
            
          </Wrapper>
          <Projects openModal={openModal} setOpenModal={setOpenModal} />
          <Wrapper>
          <Certifications/>
            <Education />
            <Contact />
          </Wrapper>
          <Footer />
          {openModal.state &&
            <ProjectDetails openModal={openModal} setOpenModal={setOpenModal} />
          }
        </Body>
      </Router>
    </ThemeProvider>
  );
}

export default App;
