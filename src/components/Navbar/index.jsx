import React from 'react'
import { Nav, NavLink, NavbarContainer, NavLogo, NavItems, IconLink, ThemeToggle, ButtonContainer, MobileIcon, MobileMenu, MobileLink } from './NavbarStyledComponent'
import { FaBars, FaLinkedinIn, FaEnvelope, FaGithub, FaSun, FaMoon } from 'react-icons/fa';
import { Bio } from '../../data/constants';
import { useTheme } from 'styled-components';

const Navbar = ({ mode = 'dark', onToggleTheme }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const theme = useTheme()
  return (
    <Nav>
      <NavbarContainer>
      <NavLogo to='/'>
      <div style={{ color: theme.primary }} className="sc-guDLey kzRRTg">&lt;</div>
<span  style={{ color: theme.text_primary }}>Daksh</span>
<div style={{ color: theme.primary }}>/</div>
<span style={{ color: theme.text_primary }}>Khungla</span>
<div style={{ color: theme.primary }} className="sc-guDLey kzRRTg">&gt;</div>
</NavLogo>

        <MobileIcon>
          <FaBars onClick={() => {
            setIsOpen(!isOpen)
          }} />
        </MobileIcon>
        <NavItems>
          <NavLink href="#about">About</NavLink>
          <NavLink href='#skills'>Skills</NavLink>
          <NavLink href='#experience'>Experience</NavLink>
          <NavLink href='#projects'>Projects</NavLink>
          <NavLink href='#education'>Education</NavLink>
          <NavLink href='#certifications'>Certifications</NavLink>
        </NavItems>
        <ButtonContainer>
          <IconLink href={`mailto:${Bio.email}`} aria-label={`Email ${Bio.name}`} title={`Email ${Bio.name}`}>
            <FaEnvelope aria-hidden="true" />
          </IconLink>
          <IconLink href={Bio.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${Bio.name} on LinkedIn`} title="LinkedIn">
            <FaLinkedinIn aria-hidden="true" />
          </IconLink>
          <IconLink href={Bio.github} target="_blank" rel="noopener noreferrer" aria-label={`${Bio.name} on GitHub`} title="GitHub">
            <FaGithub aria-hidden="true" />
          </IconLink>
          <ThemeToggle
            type="button"
            onClick={onToggleTheme}
            aria-label={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={mode === 'light'}
            title={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {mode === 'dark' ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
          </ThemeToggle>
        </ButtonContainer>
        {
          isOpen &&
          <MobileMenu isOpen={isOpen}>
            <MobileLink href="#about" onClick={() => {
              setIsOpen(!isOpen)
            }}>About</MobileLink>
            <MobileLink href='#skills' onClick={() => {
              setIsOpen(!isOpen)
            }}>Skills</MobileLink>
            <MobileLink href='#experience' onClick={() => {
              setIsOpen(!isOpen)
            }}>Experience</MobileLink>
            <MobileLink href='#projects' onClick={() => {
              setIsOpen(!isOpen)
            }}>Projects</MobileLink>
            <MobileLink href='#education' onClick={() => {
              setIsOpen(!isOpen)
            }}>Education</MobileLink>
            <MobileLink href='#certifications' onClick={() => {
              setIsOpen(!isOpen)
            }}>Certifications</MobileLink>
          </MobileMenu>
        }
      </NavbarContainer>
    </Nav>
  )
}
  
export default Navbar
