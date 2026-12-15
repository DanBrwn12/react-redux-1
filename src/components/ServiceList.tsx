import { useDispatch, useSelector } from 'react-redux';

import type { Service } from '../types';
import { selectFilteredServices } from '../store/selectors';

import SearchFilter from './SearchFilter';
import FilterStats from './FilterStats';

function ServiceList() {
  const dispatch = useDispatch();

  const services = useSelector(selectFilteredServices);

  function handleEdit(service: Service) {
    dispatch({
      type: 'START_EDITING',
      payload: {
        service: service,
      },
    });
  }

  function handleDelete(id: string) {
    dispatch({
      type: 'DELETE_SERVICE',
      payload: {
        id: id,
      },
    });
  }

  return (
    <section className="service-list">
      <div className="list-header">
        <h2>Список услуг</h2>
      </div>

      <SearchFilter />

      <FilterStats />

      {services.length === 0 && <p className="empty-list">Услуги не найдены</p>}

      <ul>
        {services.map((service) => (
          <li key={service.id}>
            <span>
              {service.name} — {service.price} ₽
            </span>

            <div className="service-actions">
              <button type="button" onClick={() => handleEdit(service)}>
                Редактировать
              </button>

              <button
                type="button"
                onClick={() => handleDelete(service.id)}
                aria-label={'Удалить ' + service.name}
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ServiceList;
