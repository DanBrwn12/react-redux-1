import { useSelector } from 'react-redux';
import { selectFilterStats } from '../store/selectors';

function FilterStats() {
  const stats = useSelector(selectFilterStats);

  return (
    <p className="filter-stats">
      Найдено: {stats.found} из {stats.total} услуг
    </p>
  );
}

export default FilterStats;
