import React from 'react';
import styled from 'styled-components';
import { certifications } from '../../data/constants'; // Replace with your certifications array

const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 40px 20px;
    background: ${({ theme }) => theme.background};
`;

const Wrapper = styled.div`
    width: 100%;
    max-width: 1200px;
    @media (min-width: 1440px) {
      max-width: 1320px;
    }
    @media (min-width: 1920px) {
      max-width: 1560px;
    }

    display: flex;
    flex-direction: column;
    gap: 24px;
`;

const Title = styled.div`
    font-size: 42px;
    text-align: center;
    font-weight: 600;
    margin-bottom: 20px;
    color: ${({ theme }) => theme.text_primary};
    @media (max-width: 768px) {
        font-size: 32px;
    }
`;

const Desc = styled.div`
    font-size: 18px;
    text-align: center;
    max-width: 600px;
    margin: 0 auto 40px auto;
    color: ${({ theme }) => theme.text_secondary};
    @media (max-width: 768px) {
        font-size: 16px;
    }
`;

const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 24px;
`;

const CertificationBox = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
    max-width: 500px;
    background: ${({ theme }) => theme.card};
    border: 1px solid ${({ theme }) => theme.cardBorder};
    box-shadow: 0px 4px 24px ${({ theme }) => theme.shadow};
    border-radius: 16px;
    padding: 18px 36px;
    transition: transform 0.3s ease, box-shadow 0.3s ease;

    &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
    }

    @media (max-width: 768px) {
        max-width: 400px;
        padding: 10px 36px;
    }
    @media (max-width: 500px) {
        max-width: 330px;
        padding: 10px 36px;
    }
`;

const CertificationTitle = styled.div`
    font-size: 24px;
    font-weight: bold;
    color: ${({ theme }) => theme.text_primary};
`;

const CertificationDetails = styled.div`
    font-size: 16px;
    color: ${({ theme }) => theme.text_secondary};
`;

const VerifyLink = styled.a`
    font-size: 16px;
    color: ${({ theme }) => theme.primary};
    text-decoration: none;
    font-weight: 600;
    margin-top: 8px;

    &:hover {
        text-decoration: underline;
    }
`;

const Certifications = () => {
    return (
        <Container id="certifications">
            <Wrapper>
                <Title>Certifications</Title>
                <Desc>
                    Explore my certifications that showcase my skills and expertise in various domains.
                </Desc>
                <Grid>
                    {certifications.map((certification, index) => (
                        <CertificationBox key={index}>
                            <CertificationTitle>{certification.name}</CertificationTitle>
                            <CertificationDetails>Issued Date: {certification.issuedDate}</CertificationDetails>
                            <VerifyLink href={certification.verifyLink} target="_blank" rel="noopener noreferrer">
                                Verify Credentials
                            </VerifyLink>
                        </CertificationBox>
                    ))}
                </Grid>
            </Wrapper>
        </Container>
    );
};

export default Certifications;
