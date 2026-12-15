import { createSelector } from 'reselect';
import type { RootState } from '../types';

function selectServices(state: RootState) {
  return state.services.items;
}

export function selectSearchTerm(state: RootState) {
  return state.filter.searchTerm;
}

export const selectFilteredServices = createSelector(
  [selectServices, selectSearchTerm],
  (services, searchTerm) => {
    const search = searchTerm.trim().toLowerCase();

    if (search === '') {
      return services;
    }

    return services.filter((service) => {
      return service.name.toLowerCase().includes(search);
    });
  },
);

export const selectFilterStats = createSelector(
  [selectFilteredServices, selectServices],
  (filteredServices, allServices) => {
    return {
      found: filteredServices.length,
      total: allServices.length,
    };
  },
);
