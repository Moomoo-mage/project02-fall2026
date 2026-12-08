import React, { useState } from 'react';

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
        <form className="form-container" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Genus"
                value={genus}
                onChange={(e) => setGenus(e.target.value)}
                required
            />
            <input
                type="text"
                placeholder="Species"
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                required
            />
            <input
                type="text"
                placeholder="Hardiness (e.g. Zone 5)"
                value={hardiness}
                onChange={(e) => setHardiness(e.target.value)}
                required
            />
            <label>
                <input
                    type="checkbox"
                    checked={available}
                    onChange={(e) => setAvailable(e.target.checked)}
                />{' '}
                Available
            </label>
            <label>
                <input
                    type="checkbox"
                    checked={deerResistant}
                    onChange={(e) => setDeerResistant(e.target.checked)}
                />{' '}
                Deer resistant
            </label>
            <button type="submit">Add Nursery Item</button>
            <div className="side-note">
                The inventory list will automatically update after adding a new
                item!
            </div>
        </form>
    );
}
