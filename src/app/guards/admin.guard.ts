import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';

import { map, take } from 'rxjs/operators';
import { AuthService } from 'src/service/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot) {
    return this.authService.getCurrentUser().pipe(
      take(1),
      map(user => {
        if (user && user.email === 'admin@gmail.com') {
          return true;
        } else {
          this.router.navigate(['/login'], {
            queryParams: { returnUrl: route.url.join('/') }
          });
          return false;
        }
      })
    );
  }
}