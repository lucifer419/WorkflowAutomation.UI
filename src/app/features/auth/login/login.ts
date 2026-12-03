import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Auth } from '../../../core/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private auth = inject(Auth);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  errorMessage = signal('');

  login() {
    this.errorMessage.set('');
    if (this.loginForm.invalid) return;

    this.auth.login(this.loginForm.getRawValue()).subscribe({
      next: (response) => {
        localStorage.setItem('token', response.token);
        // role ke hisab se redirect
        this.router.navigate([this.auth.homeRoute()]);
        console.log('Login successful');
        console.log(response);
      },
      error: (err) => {
        console.error(err);
        // backend galat password par 401 deta hai
        this.errorMessage.set(err.status === 401 ? 'Invalid email or password' : 'Login failed. Please try again.');
      }
    });
  }
}