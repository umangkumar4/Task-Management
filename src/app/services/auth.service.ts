import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { UrlService } from './url.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'access_token';
  private refreshTokenKey = 'refresh_token';

  constructor(private readonly httpClient: HttpClient,
    private readonly urlService : UrlService
  ) { }

  // Real login via dummyjson API
  login(username: string, password: string): Observable<any> {
    const body = {
      username: username,
      password: password,
      expiresInMins: 120,
    };
    return this.httpClient.post(this.urlService.LOGIN_API, body);
  }

  // Refresh token via dummyjson API
  refreshToken(refreshToken: string): Observable<any> {
    const body = {
      accessToken : this.getToken(),
      refreshToken: refreshToken,
      expiresInMins: 120,
    };
    return this.httpClient.post(this.urlService.REFRESH_TOKEN_API, body, {
      withCredentials: true
    });
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.refreshTokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.refreshTokenKey);
  }

  setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem(this.tokenKey, accessToken);
    localStorage.setItem(this.refreshTokenKey, refreshToken);
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) return false;
    return !this.isTokenExpired(token);
  }

  private isTokenExpired(token: string): boolean {
    const decoded = this.decodeToken(token);
    console.log('decoded',decoded)
    if (!decoded || !decoded.exp) return true;
    const expiryTime = decoded.exp * 1000;
    const currentTime = Date.now();
    return currentTime > expiryTime;
  }

  private decodeToken(token: string): any {
    try {
      return JSON.parse(atob(token.split('.')[1]));
    } catch (e) {
      return null;
    }
  }
}
