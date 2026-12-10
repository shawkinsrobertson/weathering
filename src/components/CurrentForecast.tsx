import useWeatherData from "../hooks/WeatherData";
import type { Location } from '../App';

type Props = {
    location: Location | null;
};

export default function CurrentForecast({ location }: Props) {
    const { weatherData, loading, error } = useWeatherData(
        location? {latitude: location.latitude, longitude: location.longitude} : null);

    if(!location) return <p>Search for a location</p>;
    if(loading) return <p>Loading...</p>; //consider returning skeleton
    if(error) return <p>Trouble loading the forecast: {error.message}</p>;
    if(!weatherData) return <p>There's no forecast currently available for this area.</p>

    //take all units, pass through unit conversion helpers, round, add units designation

    return (
        <section>
            <h2 className='location-name'>{location.name}, {location.admin1}</h2>
            <p>{location.admin2}, {location.country}</p>
            <p className='current-temp'>{weatherData.current.temperature_2m}</p>
        </section>
    );
}

