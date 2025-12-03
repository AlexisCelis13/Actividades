import { Routes } from '@angular/router';
import { ListaEstados } from './components/lista-estados/lista-estados';
import { ListaCategorias } from './components/lista-categorias/lista-categorias';
import { ListaNoticias } from './components/lista-noticias/lista-noticias';
import { Login } from './components/login/login';
import { Registro } from './components/registro/registro';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'registro', component: Registro },
  { path: 'lista-estados', component: ListaEstados, runGuardsAndResolvers: 'always' },
  { path: 'lista-categorias', component: ListaCategorias, runGuardsAndResolvers: 'always' },
  { path: 'lista-noticias', component: ListaNoticias, runGuardsAndResolvers: 'always' },
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];
