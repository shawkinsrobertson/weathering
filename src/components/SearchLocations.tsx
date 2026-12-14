import { locationSearch } from "../hooks/LocationSearch";
import { useState } from 'react';
import type { Location } from '../App';
import './SearchLocations.css';

type Props = {
    onSelect: (location: Location) => void;
};

export default function SearchLocations({ onSelect }: Props) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Location[]>([]);

    async function handleSearch() {
        const data = await locationSearch(query);
        setResults(data.results ?? []);
    };

    function handleSelect(location: Location) {
        onSelect(location);
        setResults([]);
    }

    return (
        <>
        <section id='search'>
            <div className='search-controls'>
                <input 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder='search for a location'
                />
                <button type="button" className="search-button" onClick={handleSearch}>Search</button>
            </div>
            {results.map((location) => (
                <button
                key={`${location.name}-${location.latitude}-${location.longitude}`}
                onClick={() => handleSelect(location)}
                >
                    <p>{location.name}, {location.admin1}</p>
                    <p>{location.admin2}, {location.country}</p></button>
            ))}
        </section>
        </>
    );
}
