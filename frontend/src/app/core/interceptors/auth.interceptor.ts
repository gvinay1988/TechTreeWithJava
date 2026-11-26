import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { switchMap, take } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { selectAuthToken } from '../store/auth.selectors';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const store = inject(Store);
  const authService = inject(AuthService);

  if (req.url.includes('/auth/login') || req.url.includes('/health')) {
    return next(req);
  }

  return store.select(selectAuthToken).pipe(
    take(1),
    switchMap((storeToken) => {
      const token = storeToken ?? authService.getStoredToken();

      if (!token) {
        return next(req);
      }

      const authReq = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });

      return next(authReq);
    })
  );
};
