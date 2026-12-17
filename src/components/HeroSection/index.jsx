import React from 'react'
import HeroBgAnimation from '../HeroBgAnimation'
import { HeroContainer, HeroBg, HeroLeftContainer, HeroRightContainer, HeroInnerContainer, TextLoop, Title, Span, SubTitle, ResumeButton, PhotoFrame, PhotoFrameOverlay, PhotoImg } from './HeroStyle'
import HeroImg from './daksh.jpg';
import { Bio } from '../../data/constants';

const HeroSection = () => {
    return (
        <div id="about">
            <HeroContainer>
                <HeroBg>
                    <HeroBgAnimation />
                </HeroBg>
                <HeroInnerContainer >
                    <HeroLeftContainer id="Left">
                        <Title>Hey, I am <br /> {Bio.name}</Title>
                        <TextLoop>
                            <Span>
                                {Bio.role}
                            </Span>
                        </TextLoop>
                        <SubTitle>{Bio.description}</SubTitle>
                        <ResumeButton href={Bio.resume} target='display'>Check Resume</ResumeButton>
                    </HeroLeftContainer>
<HeroRightContainer id="Right">
                        <PhotoFrame>
                            <PhotoFrameOverlay />
                            <PhotoImg src={HeroImg} alt="hero-image" />
                        </PhotoFrame>
                    </HeroRightContainer>

                </HeroInnerContainer>

            </HeroContainer>
        </div>
    )
}

export default HeroSection
