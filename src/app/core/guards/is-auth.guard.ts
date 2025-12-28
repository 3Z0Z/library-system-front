import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';

import { AuthenticationService } from '@api/ms-authorization/services/authentication-service';
import { UserStore } from '@shared/services/user-store';

export const isAuthGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const userStorage = inject(UserStore);
  const session = userStorage.token();
  const expiration = userStorage.sessionExpiration();
  const now = Date.now();
  if (session && expiration && +expiration > now) {
    return true;
  }
  const sessionService = inject(AuthenticationService);
  return sessionService.refreshToken().pipe(
    map(() => {
      return true;
    }),
    catchError(() => {
      router.navigate(['/auth/login']);
      return of(false);
    })
  );
};
