import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const auth = inject(AuthService);

  if (request.url.includes('/auth/me') && auth.token) {
    return next(request.clone({
      setHeaders: { Authorization: `Bearer ${auth.token}` },
    }));
  }

  return next(request);
};
