import { Component, signal, OnDestroy } from '@angular/core';
import { RouterOutlet, RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './auth';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
  role: string | null = null;
  private sub: Subscription | null = null;

  constructor(private auth: AuthService, private router: Router) {
    this.role = localStorage.getItem('role');
    this.sub = this.auth.role$.subscribe((r) => (this.role = r));
  }

  // show Workout Guide only when logged in and not on the login page
  showWorkoutGuide(): boolean {
    try {
      return !!this.role && this['router']?.url !== '/login';
    } catch {
      return !!this.role;
    }
  }

  logout() {
    this.auth.logout();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
