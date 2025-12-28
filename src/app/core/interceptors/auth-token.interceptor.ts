import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { UserStore } from '@shared/services/user-store';

const excludedPaths = [
  '/authentication',
];

export const AuthTokenInterceptor: HttpInterceptorFn = (req, next) => {
  const userStorage = inject(UserStore);
  const token = userStorage.token();
  const isExcluded = excludedPaths.some(path => req.url.includes(path));
  if (token && !isExcluded) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      },
      withCredentials: true
    });
    return next(cloned);
  }
  return next(req);
};