import { Routes } from '@angular/router';
import { Pessoa } from './pessoa/pessoa';
import { Cadastro } from './cadastro/cadastro';
import { CadastroEvento } from './pages/cadastro-evento/cadastro-evento';
import { Empresa } from './empresa/empresa';
import { Login } from './login/login';
import { Perfil } from './perfil/perfil';
import { authGuard } from './auth.guard';

export const routes: Routes = [
    {path: '', redirectTo: 'cadastro', pathMatch: 'full'}, //Caso o URL esteja vazio, redirecione para Cadastro
    {path: 'pessoa', component: Pessoa},
    {path: 'empresa', component: Empresa},
    {path: 'cadastro', component: Cadastro},
    {path: 'eventos/novo', component: CadastroEvento},
    {path: 'entrar', component: Login},
    {path: 'perfil', component: Perfil, canActivate: [authGuard]},
    {path: '**', redirectTo: 'cadastro'}, // Caso o URL tenha um endereço inválido, redirecione para Cadastro também
];
