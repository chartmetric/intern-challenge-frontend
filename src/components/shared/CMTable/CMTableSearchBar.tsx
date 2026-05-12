import type { ChangeEvent } from 'react';
import styles from './CMTableSearchBar.module.css';

interface Props {
  /** Pairs with the table's `id` so labels/aria-controls line up. */
  id: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
}

function CMTableSearchBar({ id, value, onChange, placeholder = 'Search…' }: Props) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <input
      id={`${id}-search`}
      className={styles.input}
      type="search"
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      aria-label="Search table"
    />
  );
}

export default CMTableSearchBar;
