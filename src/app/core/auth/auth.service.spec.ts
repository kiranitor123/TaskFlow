// src/app/core/auth/auth.service.spec.ts
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';

describe('AuthService', () => {
  let service: AuthService;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('Router', ['navigate']);
    TestBed.configureTestingModule({
      providers: [
        AuthService,
        { provide: Router, useValue: spy }
      ]
    });
    service = TestBed.inject(AuthService);
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    localStorage.removeItem('auth_token');
  });

  it('should store token on login', () => {
    service.login('test@test.com', 'password');
    expect(service.getToken()).toBeTruthy();
    expect(service.isAuthenticated()).toBeTrue();
  });

  it('should clear token on logout', () => {
    service.login('test@test.com', 'password');
    service.logout();
    expect(service.getToken()).toBeNull();
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('should update isAuthenticated signal', () => {
    expect(service.isAuthenticated()).toBeFalse();
    service.login('test@test.com', 'password');
    expect(service.isAuthenticated()).toBeTrue();
  });
});