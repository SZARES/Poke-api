export interface HomeNavigationState {
  fromPage?: number;
  searchQuery?: string;
}

export function buildHomePath(fromPage = 1, searchQuery = ''): string {
  const params = new URLSearchParams();

  if (fromPage > 1) {
    params.set('page', String(fromPage));
  }

  const trimmedSearch = searchQuery.trim();
  if (trimmedSearch) {
    params.set('q', trimmedSearch);
  }

  const queryString = params.toString();
  return queryString ? `/?${queryString}` : '/';
}

export function getHomeNavigationState(state: unknown): HomeNavigationState {
  if (!state || typeof state !== 'object') {
    return {};
  }

  const navigationState = state as HomeNavigationState;
  return {
    fromPage: navigationState.fromPage,
    searchQuery: navigationState.searchQuery,
  };
}
