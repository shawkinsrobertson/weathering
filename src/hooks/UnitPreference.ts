import { useState, useEffect } from "react";

export default function useUnitPreference() {
    const [unitPreference, setUnitPreference] = useState<"metric" | "imperial">("metric");

    useEffect(() => {
        const storedPreference = localStorage.getItem("unitPreference");
        if (storedPreference === "metric" || storedPreference === "imperial") {
            setUnitPreference(storedPreference);
        }
    }, []);

    const toggleUnitPreference = () => {
        const newPreference = unitPreference === "metric" ? "imperial" : "metric";
        setUnitPreference(newPreference);
        localStorage.setItem("unitPreference", newPreference);
    };

    return { unitPreference, toggleUnitPreference };
}