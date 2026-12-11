import useWeatherData from "../hooks/WeatherData";
import type { Location } from '../App';
import './CurrentForecast.css';
import { celsiusToFahrenheit, kphToMph, formatTemperature, formatWindSpeed, secondsToHrMin, determineMoonPhase } from "../utils/UnitConversions";
import { weatherCodes } from "../utils/WeatherCodes";
import type { WeatherCode } from "../utils/WeatherCodes";
import { WiSunrise, WiMoonrise, WiSunset, WiMoonset } from 'weather-icons-react';

type Props = {
    location: Location | null;
    unitPreference: "metric" | "imperial";
};

//primary forecast card: location, icon + description, high/low, if precip, the current hour's precip percentage

export default function CurrentForecast({ location, unitPreference }: Props) {
    const { weatherData, loading, error } = useWeatherData(
        location? {latitude: location.latitude, longitude: location.longitude} : null);

    const today: number | undefined = weatherData?.current.is_day;
    const daylightString = secondsToHrMin(today, weatherData?.daily.daylight_duration);
    const moonPhaseYesterday: number | undefined =
  today !== undefined
    ? weatherData?.daily.moon_phase?.[today - 1]
    : undefined;
    const moonPhaseToday: number | undefined =
  today !== undefined
    ? weatherData?.daily.moon_phase?.[today]
    : undefined;
    const weatherCode = weatherData?.hourly.weather_code?.[0];
    const weather: WeatherCode | undefined = weatherCode != null
        ? weatherCodes.find(({code}) => code === weatherCode)
        : undefined;
    const WeatherIcon = weather?.icon;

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
        <>
        <section>
            <div className='current-forecast-main'>
            <h2 className='location-name'>{location.name}, {location.admin1}</h2>
            <p>{location.admin2}, {location.country}</p>
            {WeatherIcon ? <WeatherIcon size={88} color='#ccc' /> : null}
            <p className='weather-description'>{weather? weather?.description : 'N/A'}</p>
            </div>
            <div className='secondary-stat-cards'>
                <div className='forecast-card temp-and-feels-like'>
                    <span className='forecast-card-label'>Temp</span>                
                    <p className='stat-emphasis current-temp'>{currentTemp(unitPreference).temp}</p>
                    <p className='feels-like'>Feels like {currentTemp(unitPreference).feelsLike}</p>
                </div>
                <div className='forecast-card wind-and-gusts'>
                    <span className='forecast-card-label'>Wind</span>                
                    <p className='stat-emphasis wind-speed'>{currentWind(unitPreference).windSpeed}</p>
                    <p className='wind-gusts'>Gusts up to {currentWind(unitPreference).windGusts}</p>
                </div>
            <div className='forecast-card sun-and-day'>
                <span className='forecast-card-label'>Sun</span>
                <div className='rise-to-set-spread'>
                    <div className='sunrise-sunset'>
                        <p>{today !== undefined ? weatherData.daily.sunrise[today]?.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : 'N/A'}</p>
                         <WiSunrise size={30} color='#ccc' />
                    </div>
                    <hr className='dash'></hr>
                    <div className='sunrise-sunset'>
                        <p>{today !== undefined ? weatherData.daily.sunset[today]?.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : 'N/A'}</p>
                        <WiSunset size={30} color='#ccc' />
                    </div>
                </div>
                <p className='daylight-hours'>{daylightString}</p>
            </div>
            <div className='forecast-card moon-info'>
                <span className='forecast-card-label'>Moon</span>
                <div className='rise-to-set-spread'>
                    <div className='moonrise-moonset'>
                        <p>{today !== undefined ? weatherData.daily.moonrise[today]?.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : 'N/A'}</p>
                        <WiMoonrise size={30} color='#ccc' />
                    </div>
                    <hr className='dash'></hr>
                    <div className='moonrise-moonset'>
                        <p>{today !== undefined ? weatherData.daily.moonset[today]?.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : 'N/A'}</p>
                        <WiMoonset size={30} color='#ccc' />
                    </div>
                </div>
                    <p className='moon-phase'>{moonPhaseYesterday !== undefined && moonPhaseToday !== undefined ? determineMoonPhase(moonPhaseYesterday, moonPhaseToday) : 'N/A'}</p>
            </div>
            </div>
        </section>
        </>
    );
}

