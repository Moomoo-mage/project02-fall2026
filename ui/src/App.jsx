import React, { useState } from 'react'; // Add useState
import './globals.css';
import NurseryItems from './NurseryItems';
import CreateNurseryItem from './CreateNurseryItem';

const API_URL = 'http://localhost:8000';

export default function App() {
    const [refreshTrigger, setRefreshTrigger] = useState(0); // Add this

    function refreshItems() {
        // Add this function
        setRefreshTrigger((prev) => prev + 1);
    }

    return (
        <>
            <header>
                <h1>Nursery Inventory</h1>
            </header>
            <main>
                <NurseryItems
                    API_URL={API_URL}
                    refreshTrigger={refreshTrigger}
                />{' '}
                {/* Add prop */}
                <CreateNurseryItem
                    API_URL={API_URL}
                    onItemCreated={refreshItems}
                />{' '}
                {/* Add prop */}
            </main>
        </>
    );
}
