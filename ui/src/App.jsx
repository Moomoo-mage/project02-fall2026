import React, { useState } from 'react';
import './globals.css';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import NurseryItems from './NurseryItems';
import CreateNurseryItem from './CreateNurseryItem';

// Use environment variable for API URL, default to localhost for development
// In production (Railway), this will be empty string since frontend and backend are same origin
// Check if VITE_API_URL is explicitly set (even if empty string), otherwise use localhost
const API_URL =
    import.meta.env.VITE_API_URL !== undefined
        ? import.meta.env.VITE_API_URL // address for production architecture
        : 'http://localhost:8000'; // address for local architecture

export default function App() {
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success',
    });

    function refreshItems() {
        setRefreshTrigger((prev) => prev + 1);
    }

    function showSnackbar(message, severity = 'success') {
        setSnackbar({ open: true, message, severity });
    }

    function handleSnackbarClose(_event, reason) {
        if (reason === 'clickaway') {
            return;
        }
        setSnackbar((prev) => ({ ...prev, open: false }));
    }

    function handleItemCreated() {
        refreshItems();
        showSnackbar('Plant added');
    }

    function handleItemDeleted() {
        showSnackbar('Plant deleted');
    }

    return (
        <>
            <AppBar position="static" color="primary" elevation={0}>
                <Toolbar>
                    <Typography
                        variant="h1"
                        component="h1"
                        sx={{ flexGrow: 1 }}
                    >
                        Nursery Inventory
                    </Typography>
                </Toolbar>
            </AppBar>
            <Container maxWidth="md" sx={{ py: 4 }}>
                <Stack spacing={3}>
                    <Paper elevation={1} sx={{ p: 2 }}>
                        <Typography
                            variant="h6"
                            color="primary"
                            sx={{ mb: 2, fontWeight: 600 }}
                        >
                            Current stock
                        </Typography>
                        <NurseryItems
                            API_URL={API_URL}
                            refreshTrigger={refreshTrigger}
                            onItemDeleted={handleItemDeleted}
                        />
                    </Paper>
                    <Paper elevation={1} sx={{ p: 2 }}>
                        <Typography
                            variant="h6"
                            color="primary"
                            sx={{ mb: 1, fontWeight: 600 }}
                        >
                            Add a plant
                        </Typography>
                        <CreateNurseryItem
                            API_URL={API_URL}
                            onItemCreated={handleItemCreated}
                        />
                    </Paper>
                </Stack>
            </Container>
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleSnackbarClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert
                    onClose={handleSnackbarClose}
                    severity={snackbar.severity}
                    variant="filled"
                    sx={{ width: '100%' }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </>
    );
}
