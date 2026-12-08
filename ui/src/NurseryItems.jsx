import React, { useState, useEffect } from 'react';

export default function NurseryItems({ API_URL, refreshTrigger }) {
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
        await fetch(`${API_URL}/nursery-items/${itemId}`, {
            method: 'DELETE',
        });
        fetchItems();
    }

    return (
        <div className="todos-container">
            <ul>
                {items.map((item) => (
                    <li key={item.id}>
                        <div>
                            <span>
                                {item.available ? 'Available' : 'Unavailable'}
                            </span>{' '}
                            <span>
                                {item.deer_resistant
                                    ? 'Deer resistant'
                                    : 'Not deer resistant'}
                            </span>
                            <br />
                            {item.genus} {item.species}
                            <br />
                            Hardiness: {item.hardiness}
                        </div>
                        <button onClick={() => deleteItem(item.id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
