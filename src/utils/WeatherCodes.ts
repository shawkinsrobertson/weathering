import type { ComponentType } from "react";
import {
	WiCloudy,
	WiDayCloudy,
	WiDayFog,
	WiDaySunny,
	WiDaySunnyOvercast,
	WiFog,
	WiHail,
	WiNightAltCloudy,
	WiNightAltPartlyCloudy,
	WiNightClear,
	WiNightCloudy,
	WiNightFog,
	WiNightHail,
	WiNightRain,
	WiNightRainMix,
	WiNightRainWind,
	WiNightShowers,
	WiNightSleet,
	WiNightSnow,
	WiNightSnowWind,
	WiNightSprinkle,
	WiNightStormShowers,
	WiNightThunderstorm,
	WiRain,
	WiRainMix,
	WiRainWind,
	WiShowers,
	WiSleet,
	WiSnow,
	WiSnowWind,
	WiSnowflakeCold,
	WiSprinkle,
	WiStormShowers,
	WiThunderstorm,
} from "weather-icons-react";

export type WeatherIcon = ComponentType<{
	size?: number | string;
	color?: string;
	className?: string;
}>;

export type WeatherCode = {
	code: number;
	description: string;
	icon: WeatherIcon;
	nightIcon?: WeatherIcon;
};

export const weatherCodes: WeatherCode[] = [
	{ code: 0, description: "Clear sky", icon: WiDaySunny, nightIcon: WiNightClear },
	{ code: 1, description: "Mainly clear", icon: WiDaySunnyOvercast, nightIcon: WiNightAltPartlyCloudy },
	{ code: 2, description: "Partly cloudy", icon: WiDayCloudy, nightIcon: WiNightAltCloudy },
	{ code: 3, description: "Overcast", icon: WiCloudy, nightIcon: WiNightCloudy },
	{ code: 45, description: "Fog", icon: WiDayFog, nightIcon: WiNightFog },
	{ code: 48, description: "Depositing rime fog", icon: WiFog, nightIcon: WiNightFog },
	{ code: 51, description: "Light drizzle", icon: WiSprinkle, nightIcon: WiNightSprinkle },
	{ code: 53, description: "Moderate drizzle", icon: WiSprinkle, nightIcon: WiNightSprinkle },
	{ code: 55, description: "Dense drizzle", icon: WiSprinkle, nightIcon: WiNightSprinkle },
	{ code: 56, description: "Light freezing drizzle", icon: WiSleet, nightIcon: WiNightSleet },
	{ code: 57, description: "Dense freezing drizzle", icon: WiSleet, nightIcon: WiNightSleet },
	{ code: 61, description: "Slight rain", icon: WiRain, nightIcon: WiNightRain },
	{ code: 63, description: "Moderate rain", icon: WiRain, nightIcon: WiNightRain },
	{ code: 65, description: "Heavy rain", icon: WiRainWind, nightIcon: WiNightRainWind },
	{ code: 66, description: "Light freezing rain", icon: WiRainMix, nightIcon: WiNightRainMix },
	{ code: 67, description: "Heavy freezing rain", icon: WiRainMix, nightIcon: WiNightRainMix },
	{ code: 71, description: "Slight snowfall", icon: WiSnow, nightIcon: WiNightSnow },
	{ code: 73, description: "Moderate snowfall", icon: WiSnow, nightIcon: WiNightSnow },
	{ code: 75, description: "Heavy snowfall", icon: WiSnowWind, nightIcon: WiNightSnowWind },
	{ code: 77, description: "Snow grains", icon: WiSnowflakeCold, nightIcon: WiNightSnow },
	{ code: 80, description: "Slight rain showers", icon: WiShowers, nightIcon: WiNightShowers },
	{ code: 81, description: "Moderate rain showers", icon: WiShowers, nightIcon: WiNightShowers },
	{ code: 82, description: "Violent rain showers", icon: WiStormShowers, nightIcon: WiNightStormShowers },
	{ code: 85, description: "Slight snow showers", icon: WiSnow, nightIcon: WiNightSnow },
	{ code: 86, description: "Heavy snow showers", icon: WiSnowWind, nightIcon: WiNightSnowWind },
	{ code: 95, description: "Thunderstorm", icon: WiThunderstorm, nightIcon: WiNightThunderstorm },
	{ code: 96, description: "Thunderstorm with slight hail", icon: WiHail, nightIcon: WiNightHail },
	{ code: 97, description: "Heavy thunderstorm", icon: WiThunderstorm, nightIcon: WiNightThunderstorm },
	{ code: 99, description: "Thunderstorm with heavy hail", icon: WiHail, nightIcon: WiNightHail },
];

export function getWeatherCode(
	code: number | null | undefined,
	isDay: number | null | undefined,
): WeatherCode | undefined {
	const weather = weatherCodes.find(({ code: weatherCode }) => weatherCode === code);

	if (!weather) {
		return undefined;
	}

	return isDay === 0 && weather.nightIcon
		? { ...weather, icon: weather.nightIcon }
		: weather;
}