import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:5000/auth';
  private tokenKey = 'auth_token';
  private roleKey = 'role';
  private loginKey = 'isLoggedIn';
  private roleSubject = new BehaviorSubject<string | null>(localStorage.getItem(this.roleKey));
  public role$ = this.roleSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  register(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, user);
  }

  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response) => {
        if (response?.token && response?.user) {
          localStorage.setItem(this.tokenKey, response.token);
          localStorage.setItem(this.roleKey, response.user.role);
          localStorage.setItem(this.loginKey, 'true');
          this.roleSubject.next(response.user.role);
        }
      })
    );
  }

  logout(): void {
    localStorage.clear();
    this.roleSubject.next(null);
    this.router.navigate(['/login']);
  }

  getRole(): string | null {
    return localStorage.getItem(this.roleKey);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem(this.loginKey) === 'true';
  }
}
