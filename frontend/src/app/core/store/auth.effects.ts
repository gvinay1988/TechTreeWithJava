import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { AuthService } from '../services/auth.service';
import * as AuthActions from '../store/auth.actions';

@Injectable()
export class AuthEffects {
  private readonly actions$ = inject(Actions);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      switchMap(({ credentials }) =>
        this.authService.login(credentials).pipe(
          map((response) => AuthActions.loginSuccess({ response })),
          catchError((error) =>
            of(AuthActions.loginFailure({ error: error?.error?.message ?? 'Login failed' }))
          )
        )
      )
    )
  );

  loginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess),
        tap(({ response }) => {
          this.authService.saveSession(response);
          this.router.navigate(['/dashboard']);
        })
      ),
    { dispatch: false }
  );

  loadStoredSession$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loadStoredSession),
      switchMap(() => {
        const token = this.authService.getStoredToken();
        const user = this.authService.getStoredUser();

        if (!token || !user) {
          return of(AuthActions.restoreSessionFailure());
        }

        return of(AuthActions.restoreSession({ token, user }));
      })
    )
  );

  logout$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.logout),
        tap(() => {
          this.authService.clearSession();
          this.router.navigate(['/login']);
        })
      ),
    { dispatch: false }
  );
}
