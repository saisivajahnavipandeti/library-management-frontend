import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './signup.component.html',
})
export class SignupComponent {

  errorMsg = '';
  successMsg = '';

  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(6)]],
    role: ['customer', Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  signup() {

    if (this.form.invalid) return;

    this.auth.signup(this.form.value).subscribe({
      next: () => {
        this.successMsg = 'Signup successful. Please login.';
        this.errorMsg = '';

        // small delay so user sees message
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1000);
      },

      error: (err) => {
        this.successMsg = '';
        this.errorMsg = err?.error?.message || 'Signup failed';
      }
    });
  }
}
