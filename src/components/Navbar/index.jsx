import React from 'react'
import {
  Nav,
  NavLink,
  NavbarContainer,
  NavLogo,
  NavItems,
  ThemeToggle,
  ButtonContainer,
  MobileIcon,
  MobileMenu,
  MobileLink,
  ContactMenu,
  ContactMenuButton,
  ContactMenuList,
  ContactMenuItem,
  MobileContact,
  MobileContactTitle,
  MobileContactLink,
} from './NavbarStyledComponent'
import { FaBars, FaLinkedinIn, FaEnvelope, FaGithub, FaSun, FaMoon, FaChevronDown } from 'react-icons/fa';
import { Bio } from '../../data/constants';
import { useTheme } from 'styled-components';

const contactLinks = [
  { key: 'email', label: 'Email', href: `mailto:${Bio.email}`, Icon: FaEnvelope, external: false },
  { key: 'linkedin', label: 'LinkedIn', href: Bio.linkedin, Icon: FaLinkedinIn, external: true },
  { key: 'github', label: 'GitHub', href: Bio.github, Icon: FaGithub, external: true },
];

const Navbar = ({ mode = 'dark', onToggleTheme }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [contactOpen, setContactOpen] = React.useState(false);
  const contactMenuRef = React.useRef(null);
  const contactTriggerRef = React.useRef(null);
  const mobileTriggerRef = React.useRef(null);
  const theme = useTheme()

  React.useEffect(() => {
    if (!contactOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setContactOpen(false);
        if (contactTriggerRef.current) contactTriggerRef.current.focus();
      }
    };
    const onPointerDown = (event) => {
      if (contactMenuRef.current && !contactMenuRef.current.contains(event.target)) {
        setContactOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [contactOpen]);

  React.useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        if (mobileTriggerRef.current) mobileTriggerRef.current.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <Nav>
      <NavbarContainer>
      <NavLogo to='/'>
      <div style={{ color: theme.primary }} className="sc-guDLey kzRRTg">&lt;</div>
<span  style={{ color: theme.text_primary }}>Daksh</span>
<div style={{ color: theme.primary }}>/</div>
<span  style={{ color: theme.text_primary }}>Khungla</span>
<div style={{ color: theme.primary }} className="sc-guDLey kzRRTg">&gt;</div>
</NavLogo>

        <NavItems>
          <NavLink href="#about">About</NavLink>
          <NavLink href='#skills'>Skills</NavLink>
          <NavLink href='#experience'>Experience</NavLink>
          <NavLink href='#projects'>Projects</NavLink>
          <NavLink href='#education'>Education</NavLink>
          <NavLink href='#certifications'>Certifications</NavLink>
        </NavItems>
        <ButtonContainer>
          <ContactMenu ref={contactMenuRef}>
            <ContactMenuButton
              type="button"
              ref={contactTriggerRef}
              aria-label="Contact links"
              aria-haspopup="true"
              aria-expanded={contactOpen}
              aria-controls="contact-menu"
              onClick={() => setContactOpen(!contactOpen)}
            >
              <FaEnvelope aria-hidden="true" />
              <span className="contact-label">Contact</span>
              <FaChevronDown aria-hidden="true" className="contact-chevron" />
            </ContactMenuButton>
            {contactOpen && (
              <ContactMenuList id="contact-menu" role="group" aria-label="Contact links">
                {contactLinks.map(({ key, label, href, Icon, external }) => (
                  <ContactMenuItem
                    key={key}
                    href={href}
                    onClick={() => setContactOpen(false)}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <Icon aria-hidden="true" />
                    <span>{label}</span>
                  </ContactMenuItem>
                ))}
              </ContactMenuList>
            )}
          </ContactMenu>
          <ThemeToggle
            type="button"
            onClick={onToggleTheme}
            aria-label={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={mode === 'light'}
            title={mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {mode === 'dark' ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
          </ThemeToggle>
          <MobileIcon
            type="button"
            ref={mobileTriggerRef}
            aria-label="Menu"
            aria-haspopup="true"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => {
              setIsOpen(!isOpen)
            }}
          >
            <FaBars aria-hidden="true" />
          </MobileIcon>
        </ButtonContainer>
        {
          isOpen &&
          <MobileMenu id="mobile-menu" isOpen={isOpen}>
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
            <MobileContact>
              <MobileContactTitle>Contact</MobileContactTitle>
              {contactLinks.map(({ key, label, href, Icon, external }) => (
                <MobileContactLink
                  key={key}
                  href={href}
                  onClick={() => setIsOpen(false)}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </MobileContactLink>
              ))}
            </MobileContact>
          </MobileMenu>
        }
      </NavbarContainer>
    </Nav>
  )
}

export default Navbar
