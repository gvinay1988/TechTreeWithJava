import { createAction, props } from '@ngrx/store';
import { AuthResponse, AuthUser, LoginRequest } from '../models/auth.model';

export const login = createAction('[Auth] Login', props<{ credentials: LoginRequest }>());
export const loginSuccess = createAction('[Auth] Login Success', props<{ response: AuthResponse }>());
export const loginFailure = createAction('[Auth] Login Failure', props<{ error: string }>());

export const loadStoredSession = createAction('[Auth] Load Stored Session');
export const restoreSession = createAction('[Auth] Restore Session', props<{ token: string; user: AuthUser }>());
export const restoreSessionFailure = createAction('[Auth] Restore Session Failure');

export const logout = createAction('[Auth] Logout');
export const clearError = createAction('[Auth] Clear Error');

export const toggleSidebar = createAction('[UI] Toggle Sidebar');
export const setSidebarCollapsed = createAction('[UI] Set Sidebar Collapsed', props<{ collapsed: boolean }>());
