import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';

export interface PerfilUsuario {
  nome: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenKey = 'auth_token';
  private readonly nomeKey = 'auth_nome';

  get token(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  get autenticado(): boolean {
    return this.token === 'token-demo-emily'
      && localStorage.getItem(this.nomeKey)?.toLocaleLowerCase('pt-BR') === 'emily';
  }

  enviar(nome: string, senha: string): Observable<boolean> {
    const nomeNormalizado = nome.trim();
    if (nomeNormalizado.toLocaleLowerCase('pt-BR') !== 'emily'
      || !['123456', 'senha-certa'].includes(senha)) {
      this.sair();
      return throwError(() => new Error('Nome ou senha incorretos'));
    }

    localStorage.setItem(this.tokenKey, 'token-demo-emily');
    localStorage.setItem(this.nomeKey, 'Emily');
    return of(true);
  }

  perfil(): Observable<PerfilUsuario> {
    const nomeSalvo = localStorage.getItem(this.nomeKey);
    if (nomeSalvo) {
      return of({ nome: nomeSalvo });
    }

    return this.http.get<PerfilUsuario>('/auth/me');
  }

  sair(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.nomeKey);
  }
}
