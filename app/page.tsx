import SignIn from "@/components/sign-in";
import styled from "styled-components";
import Header from "@/components/Header";

const StyledWrapper = styled.div`
    background-color: #abf6ff;
    width: 90vw;
    margin: 0 auto;
    border: 2px solid darkblue;
`;

const StyledContainer = styled.div`
    display: flex;
    flex-direction: row;
    width: 100%;
    height: 100vw;
    padding: 2%;
    justify-content: center;
    margin-top: 5%;
`;

export default async function HomePage() {
  return (
      <StyledWrapper>
          <Header/>
          <StyledContainer>
              <SignIn/>
          </StyledContainer>
      </StyledWrapper>
  );
}