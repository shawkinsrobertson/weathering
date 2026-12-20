import './UnitToggle.css';

type Props = {
    unitPreference: "metric" | "imperial";
    onToggle: () => void;
};

export default function UnitToggle({ unitPreference, onToggle }: Props) {
    return (
        <button
            type="button"
            className="unit-toggle"
            onClick={onToggle}
            aria-label={`Switch to ${unitPreference === "metric" ? "imperial" : "metric"} units`}
            title={`Switch to ${unitPreference === "metric" ? "imperial" : "metric"} units`}
        >
            <span className={unitPreference === "metric" ? "active" : ""}>
                <span className="unit-toggle-full">Metric</span>
                <span className="unit-toggle-short" aria-hidden="true">M</span>
            </span>
            <span className={unitPreference === "imperial" ? "active" : ""}>
                <span className="unit-toggle-full">Imperial</span>
                <span className="unit-toggle-short" aria-hidden="true">I</span>
            </span>
        </button>
    );
}