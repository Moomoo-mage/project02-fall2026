import React, { useState, useEffect } from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';

export default function NurseryItems({
    API_URL,
    refreshTrigger,
    onItemDeleted,
}) {
    const [items, setItems] = useState([]);

    async function fetchItems() {
        const response = await fetch(`${API_URL}/nursery-items`);
        const data = await response.json();
        setItems(data);
    }

    useEffect(() => {
        fetchItems();
    }, [refreshTrigger]);

    async function deleteItem(itemId) {
        const response = await fetch(`${API_URL}/nursery-items/${itemId}`, {
            method: 'DELETE',
        });
        if (response.ok) {
            fetchItems();
            if (onItemDeleted) {
                onItemDeleted();
            }
        }
    }

    if (items.length === 0) {
        return (
            <Typography color="text.secondary">
                No plants in inventory yet.
            </Typography>
        );
    }

    return (
        <Stack spacing={2} divider={<Divider flexItem />}>
            {items.map((item) => (
                <Box
                    key={item.id}
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 2,
                    }}
                >
                    <Box>
                        <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                            <Chip
                                size="small"
                                color={item.available ? 'success' : 'default'}
                                label={
                                    item.available ? 'Available' : 'Unavailable'
                                }
                            />
                            <Chip
                                size="small"
                                color={
                                    item.deer_resistant
                                        ? 'secondary'
                                        : 'default'
                                }
                                variant={
                                    item.deer_resistant ? 'filled' : 'outlined'
                                }
                                label={
                                    item.deer_resistant
                                        ? 'Deer resistant'
                                        : 'Not deer resistant'
                                }
                            />
                        </Stack>
                        <Typography variant="subtitle1" fontWeight={600}>
                            {item.genus} {item.species}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Hardiness: {item.hardiness}
                        </Typography>
                    </Box>
                    <Button
                        color="error"
                        variant="outlined"
                        size="small"
                        onClick={() => deleteItem(item.id)}
                    >
                        Delete
                    </Button>
                </Box>
            ))}
        </Stack>
    );
}
