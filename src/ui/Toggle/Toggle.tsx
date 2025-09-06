import './styles.css';

type ToggleProps = {
  /** Whether the switch is in the ON state */
  checked: boolean;
  /** Callback fired with the next state when user toggles */
  onChange: (next: boolean) => void;
  /** Text label displayed when ON and OFF */
  label?: {on: string, off: string};
  /** Accessible label for the input element */
  ariaLabel?: string;
  /** Size multiplier relative to the base size (1 = default) */
  size?: number;
};

function Toggle({ checked, onChange, label, ariaLabel, size = 1 }: ToggleProps) {
  const style = { ['--switch-scale' as any]: size } as React.CSSProperties;
  return (
    <label className="Switch" style={style}>
      <input
        className="Switch__input"
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-label={ariaLabel ?? (checked ? label?.on : label?.off)}
      />
      <span className={`Switch__track ${checked ? 'is-on' : ''}`}>
        <span className="Switch__icon Switch__icon--sun" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
            <path d="M12 2v2m0 16v2M4 12H2m20 0h-2M5.64 5.64l1.41 1.41m9.9 9.9l1.41 1.41m0-12.72l-1.41 1.41m-9.9 9.9l-1.41 1.41" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </span>
        <span className="Switch__icon Switch__icon--moon" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" strokeWidth="2" fill="none"/>
          </svg>
        </span>
        <span className="Switch__thumb" />
      </span>
      {label && <span className="Switch__text">{checked ? label.on : label.off}</span>}
    </label>
  );
}

export default Toggle;


