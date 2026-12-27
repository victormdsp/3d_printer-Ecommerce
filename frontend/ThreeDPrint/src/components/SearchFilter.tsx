import { useState, type KeyboardEvent } from 'react';

export const SearchFilter = (apiFunction: any) => {

    const [query, setQuery] = useState('');

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            // Prevent default behavior if needed
            e.preventDefault();
            console.log('Submitted:', query);
            // apiFunction();
        }
    };


    return (
        <input
            type="search"
            className="search"
            placeholder="Search by name"
            aria-label="Search products by name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
        />
    )
}