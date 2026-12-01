import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';
import { CepEndereco, CepService } from '../cep.service';

@Component({
  selector: 'app-perfil',
  imports: [FormsModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly cepService = inject(CepService);

  nome = '';
  cep = '';
  endereco: CepEndereco | null = null;
  mensagemCep = '';
  mensagemPerfil = '';

  ngOnInit(): void {
    this.auth.perfil().subscribe({
      next: perfil => {
        this.nome = perfil.nome;
      },
      error: () => {
        this.mensagemPerfil = 'Não foi possível carregar o perfil. Entre novamente.';
      },
    });
  }

  buscarCep(): void {
    this.mensagemCep = '';
    this.endereco = null;

    if (this.cep.replace(/\D/g, '').length !== 8) {
      this.mensagemCep = 'Informe um CEP válido com 8 dígitos.';
      return;
    }

    this.cepService.buscarCep(this.cep).subscribe({
      next: endereco => {
        if (endereco.erro) {
          this.mensagemCep = 'CEP não encontrado.';
        } else {
          this.endereco = endereco;
        }
      },
      error: () => {
        this.mensagemCep = 'Não foi possível consultar o CEP.';
      },
    });
  }

  sair(): void {
    this.auth.sair();
  }
}
