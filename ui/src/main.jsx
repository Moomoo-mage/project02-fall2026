import React from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import App from './App.jsx';

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#2e7d32',
            light: '#60ad5e',
            dark: '#005005',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#558b2f',
            light: '#85bb5b',
            dark: '#255d00',
            contrastText: '#ffffff',
        },
        success: {
            main: '#2e7d32',
        },
        background: {
            default: '#f1f5f0',
            paper: '#ffffff',
        },
        text: {
            primary: '#1b2e1c',
            secondary: '#4a5c4b',
        },
    },
    shape: {
        borderRadius: 10,
    },
    typography: {
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontSize: '1.75rem',
            fontWeight: 600,
        },
    },
});

function main() {
    const rootEl = document.getElementById('app');
    const root = createRoot(rootEl);
    root.render(
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <App />
        </ThemeProvider>
    );
}

main();
