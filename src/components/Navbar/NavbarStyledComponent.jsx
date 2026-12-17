import { Link as LinkR } from 'react-router-dom';
import styled from 'styled-components';

export const Nav = styled.div`
    background-color: ${({theme}) => theme.navBg};
    border-bottom: 1px solid ${({theme}) => theme.border};
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    position: sticky;
    top: 0;
    z-index: 10;
    @media (max-width: 960px) {
        trastion: 0.8s all ease;
    }
`;
export const NavbarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  z-index: 1;
  width: 100%;
  padding: 0 24px;
  max-width: 1200px;
  @media (min-width: 1440px) {
    max-width: 1320px;
  }
  @media (min-width: 1920px) {
    max-width: 1600px;
  }

`;

export const NavLogo = styled(LinkR)`
    width: 80%;    
    padding: 0 6px;
    display: flex;
    justify-content: start;
    align-items: center;
    text-decoration: none;
    @media (max-width: 640px) {
      padding: 0 0px;
  }
`;
export const Span = styled.div`
    padding: 0 4px;
    font-weight: bold;
    font-size: 18px;
`;
export const NavItems = styled.ul`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content:center;
    gap: 32px;
    padding: 0 6px;
    list-style: none;

    @media screen and (max-width: 768px) {
      display: none;
    }
`;

export const NavLink = styled.a`
    color: ${({ theme }) => theme.text_primary};
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    text-decoration: none;
    :hover {
      color: ${({ theme }) => theme.primary};
    }

    &.active {
      border-bottom: 2px solid ${({ theme }) => theme.primary};
    }
`;


export const GitHubButton = styled.a`
  border: 1.8px solid ${({ theme }) => theme.primary};
  justify-content: center;
  display: flex;
  align-items: center;
  height: 70%;
  border-radius: 20px;
  color: ${({ theme }) => theme.primary};
  cursor: pointer;
  padding: 0 20px;
  font-weight: 500;
  text-decoration: none;
  font-size: 16px;
  transition: all 0.6s ease-in-out;
    :hover {
      background: ${({ theme }) => theme.primary};
      color: ${({ theme }) => theme.white};     
    }
    @media screen and (max-width: 768px) { 
    font-size: 14px;
    }
`;

export const ButtonContainer = styled.div`
  width: auto;
  height: 100%;
  display: flex;
  justify-content: end;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  padding: 0 6px;
  margin-left: 20px;
  @media screen and (max-width: 768px) {
    gap: 2px;
    margin-left: 0;
    padding-right: 6px;
  }
`;

export const IconLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: none;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 20px;
  padding: 6px;
  border-radius: 8px;
  cursor: pointer;
  text-decoration: none;
  transition: color 0.2s ease-in-out, transform 0.2s ease-in-out;
  :hover,
  :focus-visible {
    color: ${({ theme }) => theme.primary};
    transform: translateY(-1px);
  }
  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 2px;
  }
  @media screen and (max-width: 768px) {
    font-size: 18px;
    padding: 4px;
  }
`;

export const ThemeToggle = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: none;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 18px;
  padding: 6px;
  border-radius: 8px;
  cursor: pointer;
  transition: color 0.2s ease-in-out, transform 0.2s ease-in-out;
  :hover,
  :focus-visible {
    color: ${({ theme }) => theme.primary};
    transform: translateY(-1px);
  }
  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 2px;
  }
  @media screen and (max-width: 768px) {
    font-size: 17px;
    width: 40px;
    height: 40px;
    min-width: 40px;
    min-height: 40px;
    padding: 0;
  }
`;


export const MobileIcon = styled.button`
  display: none;
  @media screen and (max-width: 768px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    width: 40px;
    height: 40px;
    min-width: 40px;
    min-height: 40px;
    padding: 0;
    border: none;
    background: none;
    font-size: 24px;
    line-height: 1;
    cursor: pointer;
    color: ${({ theme }) => theme.text_primary};
    border-radius: 8px;
    :hover {
      color: ${({ theme }) => theme.primary};
    }
    :focus-visible {
      outline: 2px solid ${({ theme }) => theme.primary};
      outline-offset: 2px;
    }
  }
`

export const ContactMenu = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const ContactMenuButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 14px;
  border-radius: 18px;
  border: 1px solid ${({ theme }) => theme.border};
  background: transparent;
  color: ${({ theme }) => theme.text_primary};
  font-family: inherit;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s ease-in-out, background 0.2s ease-in-out, border-color 0.2s ease-in-out;
  svg {
    font-size: 15px;
  }
  .contact-chevron {
    font-size: 10px;
    transition: transform 0.2s ease-in-out;
  }
  &[aria-expanded='true'] {
    color: ${({ theme }) => theme.primary};
    border-color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.primaryTint};
  }
  &[aria-expanded='true'] .contact-chevron {
    transform: rotate(180deg);
  }
  :hover {
    color: ${({ theme }) => theme.primary};
    border-color: ${({ theme }) => theme.primary};
  }
  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 2px;
  }
  @media screen and (max-width: 1024px) {
    .contact-label {
      display: none;
    }
    .contact-chevron {
      display: none;
    }
    width: 36px;
    padding: 0;
    justify-content: center;
  }
  @media screen and (max-width: 768px) {
    display: none;
  }
`;

export const ContactMenuList = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  min-width: 208px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.cardBorder};
  border-radius: 14px;
  box-shadow: 0 14px 34px ${({ theme }) => theme.shadow};
  z-index: 50;
`;

export const ContactMenuItem = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 9px;
  color: ${({ theme }) => theme.text_primary};
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease-in-out, background 0.2s ease-in-out;
  svg {
    font-size: 15px;
    color: ${({ theme }) => theme.text_secondary};
    transition: color 0.2s ease-in-out;
  }
  :hover,
  :focus-visible {
    color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.primaryTint};
  }
  :hover svg,
  :focus-visible svg {
    color: ${({ theme }) => theme.primary};
  }
  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: -2px;
  }
`;

export const MobileContact = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  padding-top: 14px;
  border-top: 1px solid ${({ theme }) => theme.border};
`;

export const MobileContactTitle = styled.div`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.text_muted};
  padding: 0 12px;
`;

export const MobileContactLink = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  color: ${({ theme }) => theme.text_primary};
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease-in-out, background 0.2s ease-in-out;
  svg {
    font-size: 15px;
    color: ${({ theme }) => theme.text_secondary};
  }
  :hover,
  :focus-visible {
    color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => theme.primaryTint};
  }
  :hover svg,
  :focus-visible svg {
    color: ${({ theme }) => theme.primary};
  }
  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: -2px;
  }
`;

export const MobileMenu = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 16px;
    position: absolute;
    top: 80px;
    right: 0;
    width: 100%;
    padding: 12px 40px 24px 40px;
    background: ${({ theme }) => theme.navBg};
    transition: all 0.6s ease-in-out;
    transform: ${({ isOpen }) => (isOpen ? 'translateY(0)' : 'translateY(-100%)')};
    border-radius: 0 0 20px 20px;
    box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.2);
    opacity: ${({ isOpen }) => (isOpen ? '100%' : '0')};
    z-index: ${({ isOpen }) => (isOpen ? '1000' : '-1000')};

`

export const MobileMenuItems = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 32px;
  list-style: none;
  width: 100%;
  height: 100%;
`

export const MobileMenuLink = styled(LinkR)`
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  text-decoration: none;
  :hover {
    color: ${({ theme }) => theme.primary};
  }

  &.active {
    border-bottom: 2px solid ${({ theme }) => theme.primary};
  }
`;

export const MobileMenuButton = styled.a`
  border: 1.8px solid ${({ theme }) => theme.primary};
  justify-content: center;
  display: flex;
  align-items: center;
  height: 70%;
  border-radius: 20px;
  color: ${({ theme }) => theme.primary};
  cursor: pointer;
  padding: 0 20px;
  font-weight: 500;
  text-decoration: none;
  font-size: 16px;
  transition: all 0.6s ease-in-out;

  :hover {
    background: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.white};
  }
`;

export  const MobileLink = styled.a`
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  text-decoration: none;
  :hover {
    color: ${({ theme }) => theme.primary};
  }

  &.active {
    border-bottom: 2px solid ${({ theme }) => theme.primary};
  }
`;

export const MobileNavLogo = styled(LinkR)`
  width: 80%;
  padding: 0 6px;
  display: flex;
  justify-content: start;
  align-items: center;
  text-decoration: none;
  @media (max-width: 640px) {
    padding: 0 0px;
  }
`;
