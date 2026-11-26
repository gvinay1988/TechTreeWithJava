import { createReducer, on } from '@ngrx/store';
import { AuthState, initialAuthState } from '../models/auth.model';
import * as AuthActions from './auth.actions';

export const authFeatureKey = 'auth';

export const authReducer = createReducer(
  initialAuthState,
  on(AuthActions.login, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(AuthActions.loginSuccess, (state, { response }) => ({
    ...state,
    loading: false,
    isAuthenticated: true,
    token: response.token,
    user: {
      username: response.username,
      fullName: response.fullName,
      role: response.role
    },
    error: null
  })),
  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    loading: false,
    isAuthenticated: false,
    token: null,
    user: null,
    error
  })),
  on(AuthActions.restoreSession, (state, { token, user }) => ({
    ...state,
    isAuthenticated: true,
    token,
    user,
    loading: false,
    error: null
  })),
  on(AuthActions.restoreSessionFailure, (state) => ({
    ...state,
    isAuthenticated: false,
    token: null,
    user: null
  })),
  on(AuthActions.logout, () => initialAuthState),
  on(AuthActions.clearError, (state) => ({
    ...state,
    error: null
  }))
);

export interface UiState {
  sidebarCollapsed: boolean;
}

export const initialUiState: UiState = {
  sidebarCollapsed: false
};

export const uiFeatureKey = 'ui';

export const uiReducer = createReducer(
  initialUiState,
  on(AuthActions.toggleSidebar, (state) => ({
    ...state,
    sidebarCollapsed: !state.sidebarCollapsed
  })),
  on(AuthActions.setSidebarCollapsed, (state, { collapsed }) => ({
    ...state,
    sidebarCollapsed: collapsed
  }))
);

export type AppState = {
  [authFeatureKey]: AuthState;
  [uiFeatureKey]: UiState;
};
