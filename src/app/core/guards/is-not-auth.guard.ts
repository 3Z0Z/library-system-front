import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';

import { AuthenticationService } from '@api/ms-authorization/services/authentication-service';
import { UserStore } from '@shared/services/user-store';

export const isNotAuthGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const userStorage = inject(UserStore);
  const session = userStorage.token();
  const expiration = userStorage.sessionExpiration();
  const now = Date.now();
  if (session && expiration && +expiration > now) {
    router.navigate(['/home']);
    return false;
  }
  const sessionService = inject(AuthenticationService);
  return sessionService.refreshToken().pipe(
    map(() => {
      router.navigate(['/home']);
      return false;
    }),
    catchError(() => {
      return of(true);
    })
  );
};
