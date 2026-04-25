"use client";
import styled from "styled-components";
import { signIn } from "next-auth/react";

const StyledButton=styled.div`
    border: 2px solid darkblue;
    border-radius: 15px;
    background-color: lightyellow;
    color: darkblue;
    font-family: Georgia, "Times New Roman", serif;
    font-size: calc(10px + 1.5vw);
    padding: 2%;
    height: 10vw;
    width: 50vw;
    align-content: center;
    text-align: center;
`;

export default function SignIn() {
    return (
        <StyledButton
            onClick={() =>
                signIn("google", { callbackUrl: "/userProfile" })}
        >
            Sign In with Google
        </StyledButton>
    );
}