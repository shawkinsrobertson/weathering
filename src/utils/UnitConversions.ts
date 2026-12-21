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

export function determineMoonPhase(phase: number): string {
    if (!Number.isFinite(phase) || phase < 0 || phase > 1) return 'N/A';

    const phaseNames = [
        'new',
        'waxing crescent',
        'first quarter',
        'waxing gibbous',
        'full',
        'waning gibbous',
        'last quarter',
        'waning crescent',
    ];
    const phaseIndex = Math.floor((phase % 1) * phaseNames.length + 0.5) % phaseNames.length;
    return phaseNames[phaseIndex];
}

export function mmToInches(mm: number): number {
    return mm * 0.0393701;
};

export function formatPrecipitation(mm: number, unitPreference: "metric" | "imperial"): string {
    const value = unitPreference === "imperial" ? mmToInches(mm) : mm;
    const unit = unitPreference === "imperial" ? "in" : "mm";
    return `${round(value, 2)} ${unit}`;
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