import { useEffect, useRef, useState } from "react";

// Keeps what the user types on screen immediately and reports it after a short pause
export const useSearchInput = (search, onSearch, delay = 400) => {
  const [value, setValue] = useState(search);
  const [lastSearch, setLastSearch] = useState(search);
  const timer = useRef(null);

  // The search changed from outside, for example with the "Clear" button
  if (search !== lastSearch) {
    setLastSearch(search);

    if (search !== value.trim()) {
      setValue(search);
    }
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleChange = (event) => {
    const next = event.target.value;

    setValue(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => onSearch(next.trim()), delay);
  };

  return [value, handleChange];
};
