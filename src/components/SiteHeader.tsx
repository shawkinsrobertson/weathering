import UnitToggle from "./UnitToggle";
import './SiteHeader.css';

type Props = {
    unitPreference: "metric" | "imperial";
    onToggle: () => void;
};

export function SiteHeader({ unitPreference, onToggle }: Props) {
    return(
        <>
        <header className='site-header'>
            <h1 className='wordmark'>Weathering Heights</h1>
            <UnitToggle
                    unitPreference={unitPreference}
                    onToggle={onToggle}
                  />
        </header>
        </>
    )
}