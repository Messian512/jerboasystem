import './styles.css';
import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import Toggle from '../../ui/Toggle/Toggle';
import Icon from '../../ui/Icon/Icon';
import DropdownList from '../../ui/DropdownList/DropdownList';

function Header() {
  const { theme, toggleTheme } = useTheme();
  const [selected, setSelected] = useState('two');

  return (
    <div className="Header">
      <div className="Header__brand">
        <Icon name="logo" className="Header__logo" width={50} ariaLabel="Jerboa logo" />
        <Icon name="logo2" className="Header__logo" width={50} ariaLabel="Jerboa logo" />
        {/* <span className="Header__title">Jerboa System</span> */}
      </div>
        <DropdownList
          options={[
            { value: 'one', label: 'First item' },
            { value: 'two', label: 'Second item' },
            { value: 'three', label: 'Third item' },
            { value: 'four', label: 'Fourth item' },
            { value: 'five', label: 'Fifth item' },
          ]}
          placeholder="Choose..."
          // width={140}
          value={selected}
          onChange={setSelected}
        />
      <div className="Header__actions">
        <DropdownList
          options={[
            { value: 'one', label: 'First item' },
            { value: 'two', label: 'Second item' },
            { value: 'three', label: 'Third item1212121212' },
            { value: 'four', label: 'Fourth item' },
            { value: 'five', label: 'Fifth item' },
          ]}
          placeholder="Choose..."
          // width={140}
          value={selected}
          onChange={setSelected}
          fitContent={true}
        />
        <DropdownList
          options={[
            { value: 'one', label: 'First item' },
            { value: 'two', label: 'Second item' },
            { value: 'three', label: 'Third item' },
            { value: 'four', label: 'Fourth item' },
            { value: 'five', label: 'Fifth item' },
          ]}
          placeholder="Choose..."
          width={300}
          value={selected}
          onChange={setSelected}
        />
        <Toggle
          checked={theme === 'dark'}
          onChange={() => toggleTheme()}
          size={1.5}
        />
      </div>
    </div>
  );
}

export default Header;


