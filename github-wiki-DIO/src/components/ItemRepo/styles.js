import styled from "styled-components";

export const ItemContainer = styled.div`
    width: 100%;
    max-width: 420px;
    background: #23272e;
    border-radius: 16px;
    box-shadow: 0 2px 12px rgba(45, 140, 255, 0.10);
    padding: 22px 20px 16px 20px;
    margin: 18px 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
    position: relative;
    transition: box-shadow 0.2s, transform 0.1s;

    &:hover {
        box-shadow: 0 6px 24px rgba(45, 140, 255, 0.18);
        transform: translateY(-2px) scale(1.01);
    }

    h3 {
        font-size: 26px;
        color: #FAFAFA;
        margin-bottom: 2px;
        font-weight: 700;
        word-break: break-all;
    }

    p {
        font-size: 15px;
        color: #FAFAFA90;
        margin-bottom: 10px;
        word-break: break-all;
    }

    a.repo-link {
        color: #2d8cff;
        text-decoration: none;
        font-weight: 500;
        margin-bottom: 8px;
        transition: color 0.2s;
    }

    a.repo-link:hover {
        color: #6a82fb;
        text-decoration: underline;
    }

    button.remover {
        background: #ff4d4f;
        color: #fff;
        border: none;
        border-radius: 8px;
        padding: 6px 18px;
        font-size: 15px;
        font-weight: 600;
        margin-top: 8px;
        align-self: flex-end;
        cursor: pointer;
        transition: background 0.2s, transform 0.1s;
        box-shadow: 0 1px 4px rgba(255,77,79,0.10);
    }

    button.remover:hover {
        background: #d9363e;
        transform: scale(1.05);
    }

    hr {
        border: none;
        border-top: 1px solid #FAFAFA30;
        margin: 16px 0 0 0;
    }
`