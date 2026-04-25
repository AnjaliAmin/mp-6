import { auth } from "@/auth"; // wherever your auth config is
import { redirect } from "next/navigation";
import SignOut from "@/components/sign-out";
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
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 100vw;
    text-align: center;
    padding: 2%;
    
`;

const StyledDiv = styled.div`
    margin-top: 10%;
    margin-bottom: 10%;
    font-family: Georgia, "Times New Roman", serif;
    font-size: calc(10px + 1.5vw);
    text-align: center;
    color: darkblue;
    border: 10px double darkblue;
    border-radius: 15px;
    background-color: lightyellow;
    padding: 5%;
`;

export default async function ProfilePage() {
    const session = await auth();

    if (!session?.user) {
        redirect("/"); // not signed in → go home
    }

    return (
        <StyledWrapper>
            <Header />
            <StyledContainer>

                <StyledDiv>
                    <h1> User Profile: </h1>
                    <p>Name: {session.user.name}</p>
                    <p>Email: {session.user.email}</p>
                </StyledDiv>
                <SignOut/>
            </StyledContainer>
        </StyledWrapper>
    );
}