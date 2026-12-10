export function celsiusToFahrenheit(celsius: number): number {
    return (celsius * 9 / 5) + 32;
}

export function kphToMph(kph: number): number {
    return kph * 0.621371;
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