import styled from "styled-components";


export const HeroContainer = styled.div`
  background: ${({ theme }) => theme.card_light};
  display: flex;
  justify-content: center;
  position: relative;
  padding: 80px 30px;
  @media (min-width: 1440px) {
    padding: 96px 40px;
  }
  @media (min-width: 1920px) {
    padding: 112px 48px;
  }
  @media (max-width: 960px) {
    padding: 66px 16px;
  }
  @media (max-width: 640) {
    padding: 32px 16px;
  }
  z-index: 1;

  clip-path: polygon(0 0, 100% 0, 100% 100%, 70% 95%, 0 100%);
`;

export const HeroBg = styled.div`
  position: absolute;
  display: flex;
  justify-content: end;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  max-width: 1360px;
  @media (min-width: 1440px) {
    max-width: 1480px;
  }
  @media (min-width: 1920px) {
    max-width: 1720px;
  }
  overflow: hidden;
  padding: 0 30px;
  top: 50%;
  left: 50%;
  -webkit-transform: translateX(-50%) translateY(-50%);
  transform: translateX(-50%) translateY(-50%);

  @media (max-width: 960px) {
    justify-content: center;
    padding: 0 0px;
  }
`;

export const HeroInnerContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1100px;

  @media (min-width: 1440px) {
    max-width: 1240px;
  }
  @media (min-width: 1920px) {
    max-width: 1480px;
  }

  @media (max-width: 960px) {
    flex-direction: column;
  }
`;
export const HeroLeftContainer = styled.div`
  width: 100%;
  order: 1;
  @media (max-width: 960px) {
    order: 2;
    margin-bottom: 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  @media (max-width: 640px) {
    order: 2;
    margin-bottom: 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;

export const HeroRightContainer = styled.div`
  width: 100%;
  display: flex;
  order: 2;
  justify-content: end;
  gap: 12px;
  @media (max-width: 960px) {
    order: 1;
    justify-content: center;
    align-items: center;
    margin-bottom: 80px;
  }

  @media (max-width: 640px) {
    margin-bottom: 30px;
  }
`;

export const Img = styled.img`
  position: relative;
  width: 100%;
  height: 100%;
  max-width: 400px;
  max-height: 400px;
  border-radius: 50%;
  border: 2px solid ${({ theme }) => theme.primary};

  @media (max-width: 768px) {
    max-width: 400px;
    max-height: 400px;
  }

  @media (max-width: 640px) {
    max-width: 280px;
    max-height: 280px;
  }
`;

export const Title = styled.div`
  font-weight: 700;
  font-size: 50px;
  color: ${({ theme }) => theme.text_primary};
  line-height: 68px;
  @media (min-width: 1440px) {
    font-size: 58px;
    line-height: 76px;
  }
  @media (min-width: 1920px) {
    font-size: 66px;
    line-height: 86px;
  }
  @media (max-width: 960px) {
    text-align: center;
  }

  @media (max-width: 640px) {
    font-size: 40px;
    line-height: 48px;
    margin-bottom: 8px;
  }
`;

export const TextLoop = styled.div`
  font-weight: 600;
  font-size: 32px;
  @media (min-width: 1440px) {
    font-size: 36px;
    line-height: 76px;
  }
  @media (min-width: 1920px) {
    font-size: 40px;
    line-height: 86px;
  }
  display: flex;
  gap: 12px;
  color: ${({ theme }) => theme.text_primary};
  line-height: 68px;
  @media (max-width: 960px) {
    text-align: center;
  }
  @media (max-width: 640px) {
    font-size: 22px;
    line-height: 34px;
    margin-bottom: 16px;
    flex-direction: column;
    align-items: center;
    gap: 2px;
  }
`;

export const Span = styled.span`
  white-space: normal;
  color: ${({ theme }) => theme.primary};
  cursor: pointer;
`;

export const SubTitle = styled.div`
  font-size: 20px;
  line-height: 32px;
  margin-bottom: 42px;
  @media (min-width: 1440px) {
    font-size: 22px;
    line-height: 34px;
    margin-bottom: 48px;
  }
  @media (min-width: 1920px) {
    font-size: 24px;
    line-height: 36px;
    margin-bottom: 56px;
  }
  color: ${({ theme }) => theme.text_body};

  @media (max-width: 960px) {
    text-align: center;
  }

  @media (max-width: 640px) {
    font-size: 16px;
    line-height: 32px;
  }
`;

export const ResumeButton = styled.a`
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: auto;
    min-width: 200px;
    max-width: 100%;
    text-align: center;
    white-space: nowrap;
    line-height: 1.25;
    padding: 16px 36px;
    color:${({ theme }) => theme.white};
    border-radius: 20px;
    cursor: pointer;
    font-size: 20px;
    font-weight: 600;
    transition: all 0.2s ease-in-out !important;
    background: hsla(271, 100%, 50%, 1);
    background: linear-gradient(225deg, hsla(271, 100%, 50%, 1) 0%, hsla(294, 100%, 50%, 1) 100%);
    background: -moz-linear-gradient(225deg, hsla(271, 100%, 50%, 1) 0%, hsla(294, 100%, 50%, 1) 100%);
    background: -webkit-linear-gradient(225deg, hsla(271, 100%, 50%, 1) 0%, hsla(294, 100%, 50%, 1) 100%);
    box-shadow: 0 14px 34px ${({ theme }) => theme.shadow};
    &:hover {
        transform: scale(1.05);
    transition: all 0.4s ease-in-out;
    box-shadow: 0 18px 40px ${({ theme }) => theme.shadow};
    filter: brightness(1);
    }    
    
    
    @media (max-width: 640px) {
        padding: 13px 30px;
        font-size: 18px;
    } 

`;

export const PhotoFrame = styled.div`
  position: relative;
  width: 320px;
  height: 320px;
  @media (min-width: 1440px) {
    width: 380px;
    height: 380px;
  }
  @media (min-width: 1920px) {
    width: 440px;
    height: 440px;
  }
  margin: 2rem auto;
  border-radius: 1.75rem;
  background: ${({ theme }) => theme.photoFrame};
  box-shadow: ${({ theme }) => theme.photoFrameShadow};
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: box-shadow 0.3s, transform 0.3s;
  max-width: 90vw;
  max-height: 90vw;
  cursor: pointer;

  &:hover {
    box-shadow: ${({ theme }) => theme.photoFrameShadowHover};
    transform: scale(1.03) rotate(-2deg);
  }
`;

export const PhotoFrameOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ theme }) => theme.photoOverlay};
  opacity: ${({ theme }) => theme.photoOverlayOpacity};
  z-index: 1;
  pointer-events: none;
`;

export const PhotoImg = styled.img`
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  object-fit: cover;
  object-position: 50% 18%;
  border: 2px solid ${({ theme }) => theme.photoBorder};
  border-radius: 1.75rem;
  z-index: 2;
  box-shadow: ${({ theme }) => theme.photoImgShadow};
  transition: box-shadow 0.2s;
`;
