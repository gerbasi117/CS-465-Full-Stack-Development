import { Component } from '@angular/core';
import { AuthenticationService, LoginCredentials } from '../../services/authentication.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials: LoginCredentials = {
    email: 'admin@travlr.com',
    password: 'Password123!'
  };

  message = '';

  constructor(private auth: AuthenticationService) {}

  onLogin(): void {
    this.auth.login(this.credentials).subscribe({
      next: (response) => {
        this.auth.saveToken(response.token);
        this.message = 'Login successful.';
      },
      error: (err) => {
        console.error(err);
        this.message = 'Login failed. Check the email and password.';
      }
    });
  }
}
