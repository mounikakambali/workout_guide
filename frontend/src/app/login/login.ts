import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  loginForm: FormGroup;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const payload = { ...this.loginForm.value, email: (this.loginForm.value.email || '').trim().toLowerCase() };
      this.authService.login(payload).subscribe({
        next: () => {
          const role = localStorage.getItem('role');

          if (role === 'admin') {
            this.router.navigate(['/admin']);
          } else if (role === 'trainer') {
            this.router.navigate(['/trainer']);
          } else {
            this.router.navigate(['/profile']);
          }
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = err.error?.message || 'Login failed';
        }
      });
    }
  }
}
