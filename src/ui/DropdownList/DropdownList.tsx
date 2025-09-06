import './styles.css';
import { useEffect, useMemo, useRef, useState } from 'react';

type Option = { value: string; label: string };

type DropdownListProps = {
  options: Option[];
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  /** Fixed width in px (used when widthMode is 'fixed' or width provided without widthMode) */
  width?: number;
  /** Default selected value; if not set, uses first option */
  defaultValue?: string;
  /** If true and width is not provided, width fits the longest option; otherwise fills parent */
  fitContent?: boolean;
};

function DropdownList({ options, value, placeholder = 'Select...', onChange, width, defaultValue, fitContent = false }: DropdownListProps) {
  const isControlled = value !== undefined;
  const [open, setOpen] = useState(false);
  const pendingToggle = useRef<boolean | null>(null);
  const measureRef = useRef<HTMLSpanElement | null>(null);
  const [contentPx, setContentPx] = useState<number | undefined>(undefined);

  const initial = useMemo(() => {
    if (isControlled) return '';
    if (defaultValue !== undefined) return defaultValue;
    return options[0]?.value ?? '';
  }, [isControlled, defaultValue, options]);

  const [inner, setInner] = useState<string>(initial);

  useEffect(() => {
    if (!isControlled) {
      setInner(initial);
    }
  }, [initial, isControlled]);

  const currentValue = isControlled ? (value as string) : inner;

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value;
    if (!isControlled) setInner(next);
    onChange?.(next);
  }

  // Resolve width mode based on props
  const mode: 'parent' | 'content' | 'fixed' = width != null ? 'fixed' : (fitContent ? 'content' : 'parent');
  const containerStyle: React.CSSProperties = {};
  if (mode === 'parent') containerStyle.width = '100%';
  if (mode === 'fixed' && width != null) containerStyle.width = width;
  if (mode === 'content' && contentPx != null) containerStyle.width = contentPx;

  // Measure longest option for content mode
  useEffect(() => {
    if (mode !== 'content') return;
    const longest = options.reduce((acc, o) => (o.label.length > acc.length ? o.label : acc), '');
    if (!measureRef.current) return;
    measureRef.current.textContent = longest || '';
    // measure pure text width and then add paddings/borders
    const textWidth = measureRef.current.offsetWidth;
    const extras = 10 /* left padding */ + 18 /* right padding */ + 2 /* borders */;
    setContentPx(textWidth + extras);
  }, [options, mode]);

  return (
    <div className={`DropdownList ${open ? 'is-open' : ''}`} style={containerStyle}>
      <select
        className="DropdownList__select"
        value={currentValue}
        onChange={(e) => { handleChange(e); setOpen(false); pendingToggle.current = null; }}
        onBlur={() => setOpen(false)}
        onMouseDown={() => {
          pendingToggle.current = !open;
          setTimeout(() => {
            if (pendingToggle.current !== null) {
              setOpen(pendingToggle.current);
              pendingToggle.current = null;
            }
          }, 0);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false);
          if (e.key === ' ' || e.key === 'ArrowDown') setOpen(true);
        }}
      >
        {placeholder && <option value="" disabled hidden>{placeholder}</option>}
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {mode === 'content' && (
        <span className="DropdownList__measure" ref={measureRef} aria-hidden="true" />
      )}
      <span className="DropdownList__arrow" aria-hidden="true" />
    </div>
  );
}

export default DropdownList;


