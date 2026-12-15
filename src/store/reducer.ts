import type { RootState } from '../types';
import type { AppAction } from './actions';

const initialState: RootState = {
  services: {
    items: [],
  },

  filter: {
    searchTerm: '',
  },

  form: {
    name: '',
    price: '',
    editingId: null,
    errors: {},
  },
};

export function rootReducer(state: RootState = initialState, action: AppAction): RootState {
  switch (action.type) {
    case 'ADD_SERVICE':
      return {
        ...state,
        services: {
          items: [...state.services.items, action.payload],
        },
      };

    case 'UPDATE_SERVICE':
      return {
        ...state,
        services: {
          items: state.services.items.map((service) => {
            if (service.id === action.payload.id) {
              return action.payload;
            }

            return service;
          }),
        },
      };

    case 'DELETE_SERVICE':
      return {
        ...state,
        services: {
          items: state.services.items.filter((service) => {
            return service.id !== action.payload.id;
          }),
        },

        form: state.form.editingId === action.payload.id ? initialState.form : state.form,
      };

    case 'SET_FORM_FIELD':
      if (action.payload.field === 'name') {
        return {
          ...state,
          form: {
            ...state.form,
            name: action.payload.value,
            errors: {
              ...state.form.errors,
              name: undefined,
            },
          },
        };
      }

      return {
        ...state,
        form: {
          ...state.form,
          price: action.payload.value,
          errors: {
            ...state.form.errors,
            price: undefined,
          },
        },
      };

    case 'START_EDITING':
      return {
        ...state,
        form: {
          name: action.payload.service.name,
          price: String(action.payload.service.price),
          editingId: action.payload.service.id,
          errors: {},
        },
      };

    case 'CANCEL_EDITING':
    case 'CLEAR_FORM':
      return {
        ...state,
        form: {
          ...initialState.form,
        },
      };

    case 'SET_VALIDATION_ERROR':
      if (action.payload.field === 'name') {
        return {
          ...state,
          form: {
            ...state.form,
            errors: {
              ...state.form.errors,
              name: action.payload.error,
            },
          },
        };
      }

      return {
        ...state,
        form: {
          ...state.form,
          errors: {
            ...state.form.errors,
            price: action.payload.error,
          },
        },
      };

    case 'SET_SEARCH_TERM':
      return {
        ...state,
        filter: {
          searchTerm: action.payload.searchTerm,
        },
      };

    case 'CLEAR_SEARCH':
      return {
        ...state,
        filter: {
          searchTerm: '',
        },
      };

    default:
      return state;
  }
}
