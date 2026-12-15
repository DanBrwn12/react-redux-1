import { useRef, type ChangeEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { selectSearchTerm } from '../store/selectors';

function SearchFilter() {
  const dispatch = useDispatch();
  const searchTerm = useSelector(selectSearchTerm);

  const searchInput = useRef<HTMLInputElement>(null);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    dispatch({
      type: 'SET_SEARCH_TERM',
      payload: {
        searchTerm: event.target.value,
      },
    });
  }

  function handleClear() {
    dispatch({
      type: 'CLEAR_SEARCH',
    });

    if (searchInput.current) {
      searchInput.current.focus();
    }
  }

  return (
    <div className="search-filter">
      <input
        ref={searchInput}
        type="text"
        value={searchTerm}
        onChange={handleChange}
        placeholder="Поиск услуг..."
        aria-label="Поиск услуг"
      />

      <button type="button" onClick={handleClear} aria-label="Очистить поиск">
        ✕
      </button>
    </div>
  );
}

export default SearchFilter;
