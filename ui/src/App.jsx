import React, { useState } from 'react';
import './globals.css';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import NurseryItems from './NurseryItems';
import CreateNurseryItem from './CreateNurseryItem';

const API_URL = 'http://localhost:8000';

export default function App() {
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    function refreshItems() {
        setRefreshTrigger((prev) => prev + 1);
    }

    return (
        <>
            <AppBar position="static" color="primary" elevation={0}>
                <Toolbar>
                    <Typography variant="h1" component="h1" sx={{ flexGrow: 1 }}>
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
                            onItemCreated={refreshItems}
                        />
                    </Paper>
                </Stack>
            </Container>
        </>
    );
}
