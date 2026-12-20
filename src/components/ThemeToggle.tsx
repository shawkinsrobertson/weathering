import { FaMoon, FaSun } from 'react-icons/fa';
import { useTheme } from '../hooks/useTheme';
import './ThemeToggle.css';

export default function ThemeToggle() {
    const { theme, toggle } = useTheme();
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    const ThemeIcon = theme === 'light' ? FaSun : FaMoon;

    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={toggle}
            aria-label="Toggle dark mode"
            aria-pressed={theme === 'dark'}
            title={`Switch to ${nextTheme} theme`}
        >
            <ThemeIcon aria-hidden="true" />
            <span className="theme-toggle-label">{theme}</span>
        </button>
    );
}

