import { createFeatureSelector, createSelector } from '@ngrx/store';
import { authFeatureKey, uiFeatureKey, AppState } from './auth.reducer';

export const selectAuthState = createFeatureSelector<AppState, AppState['auth']>(authFeatureKey);
export const selectUiState = createFeatureSelector<AppState, AppState['ui']>(uiFeatureKey);

export const selectIsAuthenticated = createSelector(selectAuthState, (state) => state.isAuthenticated);
export const selectAuthToken = createSelector(selectAuthState, (state) => state.token);
export const selectAuthUser = createSelector(selectAuthState, (state) => state.user);
export const selectAuthLoading = createSelector(selectAuthState, (state) => state.loading);
export const selectAuthError = createSelector(selectAuthState, (state) => state.error);
export const selectSidebarCollapsed = createSelector(selectUiState, (state) => state.sidebarCollapsed);
