import { useEffect, useRef, useState } from 'react';
import './styles.css';

type DropdownItem = { id: string; label: string };

type DropdownProps = {
  items: DropdownItem[];
  placeholder?: string;
  onSelect?: (item: DropdownItem) => void;
};

function Dropdown({ items, placeholder = 'Select...', onSelect }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!open) return;
      const target = e.target as Node;
      if (buttonRef.current?.contains(target) || listRef.current?.contains(target)) return;
      setOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!open) return;
    if (e.key === 'Escape') { setOpen(false); buttonRef.current?.focus(); }
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIndex(i => Math.min(i + 1, items.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIndex(i => Math.max(i - 1, 0)); }
    if (e.key === 'Enter' && activeIndex >= 0) { onSelect?.(items[activeIndex]); setOpen(false); }
  }

  return (
    <div className="Dropdown">
      <button
        ref={buttonRef}
        type="button"
        className="Dropdown__button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(v => !v)}
      >
        {placeholder}
      </button>
      {open && (
        <ul
          ref={listRef}
          className="Dropdown__menu"
          role="listbox"
          tabIndex={-1}
          onKeyDown={handleKeyDown}
        >
          {items.map((it, idx) => (
            <li
              key={it.id}
              role="option"
              aria-selected={idx === activeIndex}
              className={`Dropdown__item ${idx === activeIndex ? 'is-active' : ''}`}
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => { onSelect?.(it); setOpen(false); }}
            >
              {it.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dropdown;


