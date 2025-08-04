import styled from "styled-components";

export const ButtonContainer = styled.button`
    background: linear-gradient(90deg, #2d8cff 0%, #6a82fb 100%);
    border: none;
    border-radius: 16px;
    height: 54px;
    width: 100%;
    max-width: 420px;
    margin: 10px 0 10px 0;
    color: #fff;
    font-size: 20px;
    font-weight: 600;
    letter-spacing: 0.04em;
    box-shadow: 0 2px 8px rgba(45, 140, 255, 0.12);
    transition: background 0.2s, transform 0.1s, box-shadow 0.2s;

    &:hover:enabled {
        background: linear-gradient(90deg, #2566d6 0%, #4e54c8 100%);
        cursor: pointer;
        transform: translateY(-2px) scale(1.03);
        box-shadow: 0 4px 16px rgba(45, 140, 255, 0.18);
    }

    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`