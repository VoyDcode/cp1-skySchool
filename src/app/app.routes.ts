import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { Students } from './students/students';
import { StudentsForm } from './students-form/students-form';
import { authGuard } from './shared/auth.guard';

export const routes: Routes = [
  { path: '', component: Login, title: 'skySchool - Login' },
  { path: 'home', component: Home, title: 'skySchool - Dashboard', canActivate: [authGuard] },
  { path: 'students', component: Students, title: 'skySchool - Alunos', canActivate: [authGuard] },
  { path: 'students/new', component: StudentsForm, title: 'skySchool - Novo Aluno', canActivate: [authGuard] },
  { path: 'students/edit/:id', component: StudentsForm, title: 'skySchool - Editar Aluno', canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];
