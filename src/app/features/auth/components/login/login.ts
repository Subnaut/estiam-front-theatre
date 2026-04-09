import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  email = '';
  password = '';
  error = signal('');

  constructor(private authService: Auth) {}

  submit(): void {
    this.error.set('');
    const success = this.authService.login(this.email, this.password);
    if (!success) {
      this.error.set('Identifiants invalides. Veuillez réessayer.');
    }
  }
}
