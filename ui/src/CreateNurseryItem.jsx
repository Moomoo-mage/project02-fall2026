import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';

export default function CreateNurseryItem({ API_URL, onItemCreated }) {
    const [genus, setGenus] = useState('');
    const [species, setSpecies] = useState('');
    const [hardiness, setHardiness] = useState('');
    const [available, setAvailable] = useState(false);
    const [deerResistant, setDeerResistant] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();

        const response = await fetch(`${API_URL}/nursery-items`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                genus,
                species,
                hardiness,
                available,
                deer_resistant: deerResistant,
            }),
        });

        if (response.ok && onItemCreated) {
            onItemCreated();
            setGenus('');
            setSpecies('');
            setHardiness('');
            setAvailable(false);
            setDeerResistant(false);
        }
    }

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                pt: 1,
            }}
            noValidate
            autoComplete="off"
        >
            <TextField
                required
                fullWidth
                label="Genus"
                value={genus}
                onChange={(e) => setGenus(e.target.value)}
            />
            <TextField
                required
                fullWidth
                label="Species"
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
            />
            <TextField
                required
                fullWidth
                label="Hardiness"
                value={hardiness}
                onChange={(e) => setHardiness(e.target.value)}
            />
            <FormControlLabel
                control={
                    <Checkbox
                        checked={available}
                        onChange={(e) => setAvailable(e.target.checked)}
                    />
                }
                label="Available"
            />
            <FormControlLabel
                control={
                    <Checkbox
                        checked={deerResistant}
                        onChange={(e) => setDeerResistant(e.target.checked)}
                    />
                }
                label="Deer resistant"
            />
            <Button type="submit" variant="contained">
                Add Nursery Item
            </Button>
        </Box>
    );
}
