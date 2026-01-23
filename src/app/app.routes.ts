import type { Routes } from '@angular/router';
import { TodoDemo } from './components/todo-demo/todo-demo';
import { UserDemo } from './components/user-demo/user-demo';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: TodoDemo },
  { path: 'users', component: UserDemo },
];
