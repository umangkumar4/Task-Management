import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
    localStorage.removeItem('tm_token');
  });

  it('should login and store token', (done) => {
    service.login('user','pass').subscribe(token => {
      expect(token).toBeTruthy();
      expect(localStorage.getItem('tm_token')).toBe(token);
      expect(service.isAuthenticated()).toBeTrue();
      done();
    });
  });

  it('should logout and remove token', () => {
    localStorage.setItem('tm_token','abc');
    service.logout();
    expect(service.getToken()).toBeNull();
    expect(service.isAuthenticated()).toBeFalse();
  });
});
