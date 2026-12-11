//hourly forecast component that displays icon, description, temperature, and precipitation percentage for each hour of the day, starting with the current hour. Cards should be scrollable horizontally. This component will expand from the Daily Forecast component when a user clicks on a day. The component should have an h3 title that says 'hourly forecast'.

import useWeatherData from "../hooks/WeatherData";
import type { Location } from '../App';
import './HourlyForecast.css';
import { formatTemperature, formatPrecipitation } from "../utils/UnitConversions";
import { weatherCodes } from "../utils/WeatherCodes";
import type { WeatherCode } from "../utils/WeatherCodes";

type Props = {
    location: Location | null;
    unitPreference: "metric" | "imperial";
};

export default function HourlyForecast({ location, unitPreference }: Props) {
    const { weatherData, loading, error } = useWeatherData(
        location? {latitude: location.latitude, longitude: location.longitude} : null);

    if(!location) return <p>Select a location to view the forecast.</p>;
    if(loading) return <p>Loading...</p>; //consider returning skeleton
    if(error) return <p>Trouble loading the forecast: {error.message}</p>;
    if(!weatherData) return <p>There's no forecast currently available for this area.</p>

    const hourlyForecast = weatherData?.hourly.time?.map((time, index) => {
        const weatherCode = weatherData?.hourly.weather_code?.[index];
        const weather: WeatherCode | undefined = weatherCode != null
            ? weatherCodes.find(({code}) => code === weatherCode)
            : undefined;
        const WeatherIcon = weather?.icon;
        const precipPercentage = weatherData?.hourly.precipitation_probability?.[index] !== null && weatherData?.hourly.precipitation_probability?.[index] !== undefined && weatherData?.hourly.precipitation_probability?.[index] > 0 ? `${weatherData?.hourly.precipitation_probability?.[index]}%` : 'N/A';
        const temp =  weatherData?.hourly.temperature_2m !== null ? formatTemperature(weatherData?.hourly.temperature_2m?.[index], unitPreference) : 'N/A';
        const precip =  weatherData?.hourly.precipitation?.[index] !== null && weatherData?.hourly.precipitation?.[index] !== undefined && weatherData?.hourly.precipitation?.[index] > 0 ? formatPrecipitation(weatherData?.hourly.precipitation?.[index], unitPreference) : 'N/A';

        return (
            <div key={index} className='hourly-forecast-card'>
                <p className='hourly-forecast-time'>{time.toLocaleTimeString(undefined, { hour: 'numeric'})}</p>
                {WeatherIcon ? <WeatherIcon size={24} color='#ccc' /> : null}
                <p className='hourly-forecast-description'>{weather? weather?.description : 'N/A'}</p>
                <p className='hourly-forecast-temp'>{temp}</p>
                <p className='hourly-forecast-precip'>{precipPercentage}</p>
            </div>
        );
    });

    return (
        <section className='hourly-forecast-section'>
            <h3>Hourly Forecast</h3>
            <div className='hourly-forecast-container'>
                {hourlyForecast}
            </div>
        </section>
    );
}   