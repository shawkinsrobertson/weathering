import useWeatherData from "../hooks/WeatherData";
import type { Location } from '../App';
import { celsiusToFahrenheit, kphToMph, formatTemperature, formatWindSpeed } from "../utils/UnitConversions";

type Props = {
    location: Location | null;
    unitPreference: "metric" | "imperial";
};

export default function CurrentForecast({ location, unitPreference }: Props) {
    const { weatherData, loading, error } = useWeatherData(
        location? {latitude: location.latitude, longitude: location.longitude} : null);

    if(!location) return <p>Search for a location</p>;
    if(loading) return <p>Loading...</p>; //consider returning skeleton
    if(error) return <p>Trouble loading the forecast: {error.message}</p>;
    if(!weatherData) return <p>There's no forecast currently available for this area.</p>

    //take all units, pass through unit conversion helpers, round, add units designation
    //temp, feels like
    const currentTemp = (unitPreference: "metric" | "imperial") => {
        const temp = unitPreference === "imperial" ? celsiusToFahrenheit(weatherData.current.temperature_2m) : weatherData.current.temperature_2m;
        const feelsLike = unitPreference === "imperial" ? celsiusToFahrenheit(weatherData.current.apparent_temperature) : weatherData.current.apparent_temperature;
        const formattedTemp = formatTemperature(temp, unitPreference);
        const formattedFeelsLike = formatTemperature(feelsLike, unitPreference);
        const tempAndFeelsLike = {
            temp: formattedTemp,
            feelsLike: formattedFeelsLike
        };
        return tempAndFeelsLike;
    }

    // wind speed, gusts
    const currentWind = (unitPreference: "metric" | "imperial") => {
        const windSpeed = unitPreference === "imperial" ? kphToMph(weatherData.current.wind_speed_10m) : weatherData.current.wind_speed_10m;
        const windGusts = unitPreference === "imperial" ? kphToMph(weatherData.current.wind_gusts_10m) : weatherData.current.wind_gusts_10m;
        const formattedWindSpeed = formatWindSpeed(windSpeed, unitPreference);
        const formattedWindGusts = formatWindSpeed(windGusts, unitPreference);
        const windAndGusts = {
            windSpeed: formattedWindSpeed,
            windGusts: formattedWindGusts
        };
        return windAndGusts;
    }
    //dew point
    //time 12/24h


    return (
        <section>
            <h2 className='location-name'>{location.name}, {location.admin1}</h2>
            <p>{location.admin2}, {location.country}</p>
            <p className='current-temp'>{currentTemp(unitPreference).temp}</p>
            <p className='feels-like'>{currentTemp(unitPreference).feelsLike}</p>
            <p className='wind-speed'>{currentWind(unitPreference).windSpeed}</p>
            <p className='wind-gusts'>{currentWind(unitPreference).windGusts}</p>
        </section>
    );
}

