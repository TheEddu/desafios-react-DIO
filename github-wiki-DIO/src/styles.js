import  { createGlobalStyle } from 'styled-components';

export default createGlobalStyle`
    *, *::before, *::after {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        background: linear-gradient(135deg, #232526 0%, #414345 100%);
        color: #FAFAFA;
        font-family: 'Segoe UI', 'Roboto', 'Arial', sans-serif;
        min-height: 100vh;
        letter-spacing: 0.02em;
    }

    #root {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
    }

    ::selection {
        background: #2d8cff;
        color: #fff;
    }
`