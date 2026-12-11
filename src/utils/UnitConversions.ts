export function celsiusToFahrenheit(celsius: number): number {
    return (celsius * 9 / 5) + 32;
}

export function kphToMph(kph: number): number {
    return kph * 0.621371;
}

export function secondsToHrMin(day: number | undefined, seconds?: Float32Array | null): string {
    if (day === undefined || !seconds?.length) return 'N/A';
    const totalSeconds = seconds[day];
    const hours = Math.trunc(totalSeconds / 3600);
    const minutes = Math.trunc((totalSeconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
}

export function determineMoonPhase() {
    //get today's index and yesterday's
    //is today 0 or 1? 'new' or 'full'
    //is today 0.25 or 0.75? 'first quarter' or 'last quarter'
    // otherwise, if today < 0.25 'crescent', > 0.5 'gibbeous'; yesterday < today 'waxing'; yesterday > today 'waning'
    //return string with phase
}

export function round(value: number, decimals = 0): number {
    const factor = 10 ** decimals;
    return Math.round(value * factor) / factor;
}

export function formatTemperature(celsius: number, unitPreference: "metric" | "imperial"): string {
    const value = unitPreference === "imperial" ? celsiusToFahrenheit(celsius) : celsius;
    const unit = unitPreference === "imperial" ? "f" : "c";
    return `${round(value)}°${unit.toUpperCase()}`;
}

export function formatWindSpeed(kph: number, unitPreference: "metric" | "imperial"): string {
    const value = unitPreference === "imperial" ? kphToMph(kph) : kph;
    const unit = unitPreference === "imperial" ? "mph" : "kph";
    return `${round(value)} ${unit}`;
}