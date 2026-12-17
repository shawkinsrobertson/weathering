import useWeatherData from "../hooks/WeatherData";
import type { Location } from '../App';
import './HourlyForecast.css';
import { formatTemperature } from "../utils/UnitConversions";
import { getWeatherCode } from "../utils/WeatherCodes";
import type { WeatherCode } from "../utils/WeatherCodes";

type Props = {
    location: Location | null;
    unitPreference: "metric" | "imperial";
    day: Date;
};

export default function HourlyForecast({ location, unitPreference, day }: Props) {
    const { weatherData, loading, error } = useWeatherData(
        location ? {latitude: location.latitude, longitude: location.longitude} : null);

    if(!location) return <p>Select a location to view the forecast.</p>;
    if(loading) return <p>Loading...</p>; //consider returning skeleton
    if(error) return <p>Trouble loading the forecast: {error.message}</p>;
    if(!weatherData) return <p>There's no forecast currently available for this area.</p>;

    const isSameUtcDay = (left: Date, right: Date) =>
        left.getUTCFullYear() === right.getUTCFullYear()
        && left.getUTCMonth() === right.getUTCMonth()
        && left.getUTCDate() === right.getUTCDate();

    const hourlyForecast = weatherData.hourly.time
        .map((time, index) => ({ time, index }))
        .filter(({ time }) => {
            if (!isSameUtcDay(time, day)) {
                return false;
            }

            return !isSameUtcDay(day, weatherData.current.time)
                || time.getTime() > weatherData.current.time.getTime();
        })
        .map(({ time, index }) => {
            const weatherCode = weatherData.hourly.weather_code?.[index];
            const isDay = weatherData.hourly.is_day?.[index];
            const weather: WeatherCode | undefined = getWeatherCode(weatherCode, isDay);
            const WeatherIcon = weather?.icon;
            const precipitationProbability = weatherData.hourly.precipitation_probability?.[index];
            const precipPercentage = precipitationProbability != null && precipitationProbability > 0
                ? `${Math.round(precipitationProbability)}%`
                : '';
            const temperature = weatherData.hourly.temperature_2m?.[index];
            const temp = temperature != null
                ? formatTemperature(temperature, unitPreference)
                : 'N/A';
        return (
            <div key={index} className='hourly-forecast-card'>
                <p className='hourly-forecast-time'>{time.toLocaleTimeString(undefined, { hour: 'numeric', timeZone: 'UTC'})}</p>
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