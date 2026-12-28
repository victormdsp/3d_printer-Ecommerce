import { useState, type KeyboardEvent } from 'react';

interface SearchFilterProps {
    apiFunction?: (query?: string) => void;
    value?: string;
    onChange?: (query: string) => void;
}

export const SearchFilter = ({ apiFunction, value, onChange }: SearchFilterProps) => {

    const [query, setQuery] = useState('');
    const current = value ?? query;

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            // Prevent default behavior if needed
            e.preventDefault();
            console.log('Submitted:', current);
            apiFunction?.(current);
        }
    };


    return (
        <input
            type="search"
            className="search"
            placeholder="Search by name"
            aria-label="Search products by name"
            value={current}
            onChange={(e) => {
                setQuery(e.target.value);
                onChange?.(e.target.value);
            }}
            onKeyDown={handleKeyDown}
        />
    )
}
