import { useId } from 'react';
import { useTheme } from './useTheme';

const OPTIONS = [
  { value: 'dark', label: 'Oscuro' },
  { value: 'light', label: 'Claro' },
] as const;

/** Control segmentado del tema. Lo elegido lleva ✓, además del relleno (skin.md). */
export function ThemeSwitch() {
  const [theme, setTheme] = useTheme();
  const labelId = useId();
  const name = useId();

  return (
    <div className="c-segmented" role="radiogroup" aria-labelledby={labelId}>
      <span id={labelId} className="c-segmented__label">
        Tema
      </span>
      <div className="c-segmented__options">
        {OPTIONS.map((option) => (
          <label key={option.value} className="c-segmented__option">
            <input
              className="u-sr-only"
              type="radio"
              name={name}
              value={option.value}
              checked={theme === option.value}
              onChange={() => setTheme(option.value)}
            />
            {theme === option.value && <CheckIcon />}
            {option.label}
          </label>
        ))}
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg className="c-segmented__check" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5 10 17.5 19 7" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}
