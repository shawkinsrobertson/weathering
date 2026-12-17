import UnitToggle from "./UnitToggle";
import useUnitPreference from '../hooks/UnitPreference';
import './SiteHeader.css';

export function SiteHeader() {
    const { unitPreference, toggleUnitPreference } = useUnitPreference();
    
    return(
        <>
        <header className='site-header'>
            <h1 className='wordmark'>Weathering Heights</h1>
            <UnitToggle
                    unitPreference={unitPreference}
                    onToggle={toggleUnitPreference}
                  />
        </header>
        </>
    )
}