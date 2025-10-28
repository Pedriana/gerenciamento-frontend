import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Register } from './components/register/register';
import { ListaUsuario } from './components/lista-usuario/lista-usuario';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'home', component: Home },
    { path: 'register', component: Register },
    { path: 'lista-usuarios', component: ListaUsuario }
];
