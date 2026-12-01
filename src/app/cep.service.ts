import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface CepEndereco {
  cep?: string;
  logradouro?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
  erro?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class CepService {
  private readonly http = inject(HttpClient);

  buscarCep(cep: string): Observable<CepEndereco> {
    const cepLimpo = cep.replace(/\D/g, '');
    return this.http.get<CepEndereco>(`https://viacep.com.br/ws/${cepLimpo}/json/`);
  }
}
