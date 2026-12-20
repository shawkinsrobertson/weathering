import UnitToggle from "./UnitToggle";
import ThemeToggle from "./ThemeToggle";
import './SiteHeader.css';

type Props = {
    unitPreference: "metric" | "imperial";
    onToggle: () => void;
};

export function SiteHeader({ unitPreference, onToggle }: Props) {
    return(
        <>
        <header className='site-header'>
            <ThemeToggle />
            <h1 className='wordmark'>Weathering Heights</h1>
            <UnitToggle
                    unitPreference={unitPreference}
                    onToggle={onToggle}
                  />
        </header>
        </>
    )
}