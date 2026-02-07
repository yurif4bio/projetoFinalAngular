import { Routes } from '@angular/router';
import { App } from './app';


export const routes: Routes = [
    {path: '', loadComponent: () => import('./post-list/post-list').then (m => m.PostList)},
    {path: 'post/:id', loadComponent:() => import ('./post/post').then (m => m.Posts)}
];
