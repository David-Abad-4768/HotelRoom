import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';
import { UserLogoutUseCase } from '../domain/usecases/user/user-logout.usecase';
import { UserCheckUseCase } from '../domain/usecases/user/user-check.usecase';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);

  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(
    private cookieService: CookieService,
    private userLogoutUseCase: UserLogoutUseCase,
    private userCheckUseCase: UserCheckUseCase,
    private router: Router,
  ) {
    this.checkSessionOnInit();
  }

  cookieExists(): boolean {
    return document.cookie
      .split(';')
      .some((item) => item.trim().startsWith('access_token='));
  }

  isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }

  checkAuthOnServer(): Observable<boolean> {
    return this.userCheckUseCase.execute().pipe(
      map(() => {
        this.isLoggedInSubject.next(true);
        return true;
      }),
      catchError((err) => {
        console.error('❌ /auth/check error:', err);
        this.isLoggedInSubject.next(false);
        return of(false);
      }),
    );
  }

  private checkSessionOnInit(): void {
    this.checkAuthOnServer().subscribe({
      next: (logged) => {
        console.log('Session check on init. LoggedIn:', logged);
      },
      error: (err) => {
        console.error('Error checking session on init:', err);
      },
    });
  }

  logout(): void {
    this.userLogoutUseCase.execute().subscribe({
      next: () => {
        this.cookieService.delete('access_token');
        this.isLoggedInSubject.next(false);
        this.router.navigate(['/auth/login']);
      },
      error: (error) => {
        console.error('Error en logout:', error);
      },
    });
  }
}
