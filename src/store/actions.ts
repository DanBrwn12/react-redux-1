import type { Service } from '../types';

export type AppAction =
  | {
      type: 'ADD_SERVICE';
      payload: Service;
    }
  | {
      type: 'UPDATE_SERVICE';
      payload: Service;
    }
  | {
      type: 'DELETE_SERVICE';
      payload: {
        id: string;
      };
    }
  | {
      type: 'SET_FORM_FIELD';
      payload: {
        field: 'name' | 'price';
        value: string;
      };
    }
  | {
      type: 'START_EDITING';
      payload: {
        service: Service;
      };
    }
  | {
      type: 'CANCEL_EDITING';
    }
  | {
      type: 'CLEAR_FORM';
    }
  | {
      type: 'SET_VALIDATION_ERROR';
      payload: {
        field: 'name' | 'price';
        error: string;
      };
    }
  | {
      type: 'SET_SEARCH_TERM';
      payload: {
        searchTerm: string;
      };
    }
  | {
      type: 'CLEAR_SEARCH';
    };
