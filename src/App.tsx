import './App.css';
import { useState } from 'react';
import SearchLocations from './components/SearchLocations';
import CurrentForecast from './components/CurrentForecast';

export type Location = {
  name: string;
  country_code: string;
  country: string;
  admin1: string;
  admin2: string;
  latitude: number;
  longitude: number;
};

export default function App() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  return (
    <>
    <SearchLocations onSelect={setSelectedLocation} />
    <CurrentForecast location={selectedLocation}/>
    </>
  )
}
