import './App.css';
import { useState } from 'react';
import SearchLocations from './components/SearchLocations';
import CurrentForecast from './components/CurrentForecast';
import useUnitPreference from './hooks/UnitPreference';
import DailyForecast from './components/DailyForecast';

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
  const { unitPreference } = useUnitPreference();

  return (
    <>
    <SearchLocations onSelect={setSelectedLocation} />
    <CurrentForecast location={selectedLocation} unitPreference={unitPreference}/>
    <DailyForecast location={selectedLocation} unitPreference={unitPreference}/>
    </>
  )
}
