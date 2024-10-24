import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { TestComponent } from './test/test.component';
import { AdminComponent } from './pages/admin/admin.component';

export const appRoutes: Routes = [
    { path: 'test', component:TestComponent },
    { path: 'admin', component:AdminComponent },
    { path: '', redirectTo: 'home',pathMatch:'full' },
   { path: 'home', loadChildren: () =>
        import('./pages/home/home.module').then(
          (m) => m.HomeModule
        )},
    { path: '', redirectTo: '/home/all-category', pathMatch: 'full' }
];
