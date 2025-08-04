import styled from "styled-components";

export const InputContainer = styled.div`
    border: 1.5px solid #2d8cff;
    border-radius: 16px;
    height: 54px;
    width: 100%;
    max-width: 420px;
    margin: 10px 0 10px 0;
    background: #23272e;
    box-shadow: 0 2px 8px rgba(45, 140, 255, 0.07);

    display: flex;
    align-items: center;

    input {
        background: transparent;
        border: 0;
        width: 100%;
        height: 54px;
        padding: 0 18px;
        color: #FFFFFF;
        font-size: 18px;
        outline: none;
        transition: color 0.2s;
    }

    input:focus {
        color: #2d8cff;
    }
`