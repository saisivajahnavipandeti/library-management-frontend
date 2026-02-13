import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {

  errorMsg = '';

  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  login() {

    if (this.form.invalid) return;

    this.auth.login(this.form.value).subscribe({
      next: (res: any) => {

        localStorage.setItem('token', res.token);

        // decode JWT
        const payload = JSON.parse(atob(res.token.split('.')[1]));

        if (payload.role === 'admin') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/customer']);
        }
      },

      error: () => {
        this.errorMsg = 'Invalid credentials';
      }
    });
  }
}
