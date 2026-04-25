import styled from "styled-components";

const StyledHeader=styled.header`
    padding: 2%;
    color: darkblue;
    background-color: lightyellow;
    text-align: center;
    border-bottom: 2px solid darkblue;
    font-family: Georgia, "Times New Roman", serif;
    font-size: calc(20px + 1.2vw);

`;

export default function Header() {
    return(
        <StyledHeader>
            <h1> CS391 mp-6 </h1>
        </StyledHeader>
    );
}