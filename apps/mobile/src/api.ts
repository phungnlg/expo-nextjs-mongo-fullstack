import { createApiClient } from '@core/core';
import { useStore } from './store';

const API_BASE = process.env.EXPO_PUBLIC_API_BASE ?? 'http://localhost:3000';

export const api = createApiClient({
  baseUrl: API_BASE,
  getToken: () => useStore.getState().auth?.token,
});
