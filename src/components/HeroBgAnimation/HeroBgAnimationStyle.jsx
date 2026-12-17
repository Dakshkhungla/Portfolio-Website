import styled from 'styled-components';


export const Div = styled.div`
    width:600px;
    height: 500px;
    opacity: ${({ theme }) => theme.decorationOpacity};
    filter: ${({ theme }) => theme.decorationFilter};
`
