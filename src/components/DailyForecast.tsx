//daily forecast component that displays the daily forecast for the next 7 days, including the date, weather icon, high and low temperatures, and precipitation percentage. Map over days and create a card for each day. Each card should have a short date, weather icon, high and low temps, and precip percentages. Section should have an h2 title that says 'next seven days'.

import useWeatherData from "../hooks/WeatherData";
import type { Location } from '../App';
import './DailyForecast.css';
import { formatTemperature, } from "../utils/UnitConversions";
import { weatherCodes } from "../utils/WeatherCodes";
import type { WeatherCode } from "../utils/WeatherCodes";

type Props = {
    location: Location | null;
    unitPreference: "metric" | "imperial";
};

export default function DailyForecast({ location, unitPreference }: Props) {
    const { weatherData, loading, error } = useWeatherData(
        location? {latitude: location.latitude, longitude: location.longitude} : null);

    if(!location) return <p>Select a location to view the forecast.</p>;
    if(loading) return <p>Loading...</p>; //consider returning skeleton
    if(error) return <p>Trouble loading the forecast: {error.message}</p>;
    if(!weatherData) return <p>There's no forecast currently available for this area.</p>

    const dailyForecast = weatherData?.daily.time?.map((date, index) => {
        const weatherCode = weatherData?.hourly.weather_code?.[index];
        const weather: WeatherCode | undefined = weatherCode != null
            ? weatherCodes.find(({code}) => code === weatherCode)
            : undefined;
        const WeatherIcon = weather?.icon;
        const precipPercentage = weatherData?.hourly.precipitation_probability?.[index] !== null && weatherData?.hourly.precipitation_probability?.[index] !== undefined && weatherData?.hourly.precipitation_probability?.[index] > 0 ? `${weatherData?.hourly.precipitation_probability?.[index]}%` : 'N/A';

        const highTemp =  weatherData?.daily.temperature_2m_max !== null ? formatTemperature(weatherData?.daily.temperature_2m_max?.[index], unitPreference) : 'N/A';
        const lowTemp =  weatherData?.daily.temperature_2m_min !== null ? formatTemperature(weatherData?.daily.temperature_2m_min?.[index], unitPreference) : 'N/A';
    

        return (
            <div key={index} className='daily-forecast-card' onClick={() => {}}>
                <div className='daily-date-icon-description'>
                    <p className='daily-forecast-date'>{date.toLocaleDateString(undefined, { weekday: 'short', month: 'numeric', day: 'numeric' })}</p>
                    {WeatherIcon ? <WeatherIcon size={48} color='#ccc' /> : null}
                    <p className='daily-forecast-description'>{weather? weather?.description : 'N/A'}</p>
                </div>
                <p className='daily-forecast-high-low'>{highTemp} / {lowTemp}</p>
            </div>
        );
    });

    return (
        <section className='daily-forecast-section'>
            <h2>Next Seven Days</h2>
            <div className='daily-forecast-container'>
                {dailyForecast}
            </div>
        </section>
    );
}   