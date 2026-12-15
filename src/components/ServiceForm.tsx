import type { FormEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { nanoid } from 'nanoid';

import type { RootState } from '../types';
import { validateForm } from '../utils/validateForm';

function ServiceForm() {
  const dispatch = useDispatch();

  const form = useSelector((state: RootState) => {
    return state.form;
  });

  const services = useSelector((state: RootState) => {
    return state.services.items;
  });

  let title = 'Добавление услуги';

  if (form.editingId !== null) {
    const service = services.find((item) => {
      return item.id === form.editingId;
    });

    if (service) {
      title = 'Редактирование: ' + service.name;
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const errors = validateForm(form.name, form.price);

    if (errors.name) {
      dispatch({
        type: 'SET_VALIDATION_ERROR',
        payload: {
          field: 'name',
          error: errors.name,
        },
      });
    }

    if (errors.price) {
      dispatch({
        type: 'SET_VALIDATION_ERROR',
        payload: {
          field: 'price',
          error: errors.price,
        },
      });
    }

    if (errors.name || errors.price) {
      return;
    }

    const name = form.name.trim();
    const price = Number(form.price);

    if (form.editingId === null) {
      dispatch({
        type: 'ADD_SERVICE',
        payload: {
          id: nanoid(),
          name: name,
          price: price,
        },
      });
    } else {
      dispatch({
        type: 'UPDATE_SERVICE',
        payload: {
          id: form.editingId,
          name: name,
          price: price,
        },
      });
    }

    dispatch({
      type: 'CLEAR_FORM',
    });
  }

  function handleCancel() {
    dispatch({
      type: 'CANCEL_EDITING',
    });
  }

  return (
    <section
      className={form.editingId === null ? 'service-form' : 'service-form service-form--editing'}
    >
      <h2>{title}</h2>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="service-name">Название услуги</label>

        <input
          id="service-name"
          type="text"
          value={form.name}
          onChange={(event) => {
            dispatch({
              type: 'SET_FORM_FIELD',
              payload: {
                field: 'name',
                value: event.target.value,
              },
            });
          }}
          placeholder="Название услуги"
        />

        {form.errors.name && (
          <p className="field-error" role="alert">
            {form.errors.name}
          </p>
        )}

        <label htmlFor="service-price">Цена</label>

        <input
          id="service-price"
          type="number"
          step="any"
          value={form.price}
          onChange={(event) => {
            dispatch({
              type: 'SET_FORM_FIELD',
              payload: {
                field: 'price',
                value: event.target.value,
              },
            });
          }}
          placeholder="Цена"
        />

        {form.errors.price && (
          <p className="field-error" role="alert">
            {form.errors.price}
          </p>
        )}

        <div className="form-buttons">
          <button type="submit">Save</button>

          {form.editingId !== null && (
            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ServiceForm;
