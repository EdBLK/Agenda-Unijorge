import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  nome = '';
  senha = '';
  mensagem = '';

  entrar(): void {
    this.mensagem = '';
    this.auth.enviar(this.nome, this.senha).subscribe({
      next: () => void this.router.navigate(['/perfil']),
      error: () => {
        this.mensagem = 'Nome ou senha incorretos.';
      },
    });
  }
}
