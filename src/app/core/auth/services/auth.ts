import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  isAuthenticated = signal<boolean>(!!localStorage.getItem('auth_token'));
  private readonly TOKEN_KEY = 'auth_token';

  constructor(private router: Router) {}

  login(email: string, password: string): void {
    if (email && password) {
      const dummyToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9';
      localStorage.setItem(this.TOKEN_KEY, dummyToken);
      this.isAuthenticated.set(true);
      this.router.navigate(['/dashboard']);
    }
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.isAuthenticated.set(false);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isTokenExpired(): boolean {
    const token = this.getToken();
    //Todo Implementar lógica de expiración real basada en el payload del token
    return !token;
  }
}