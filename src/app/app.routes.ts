import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { TestComponent } from './test/test.component';
import { AdminComponent } from './pages/admin/admin.component';
import { MobileSignupComponent } from './pages/mobile-signup/mobile-signup.component';
import { LoginComponent } from './pages/login/login.component';

export const appRoutes: Routes = [
  
    { path: 'test', component:TestComponent },
    { path: 'admin', component:AdminComponent },
    { path: 'login', component:LoginComponent },
    { path: '', redirectTo: 'home',pathMatch:'full' },
   { path: 'home', loadChildren: () =>
        import('./pages/home/home.module').then(
          (m) => m.HomeModule
        )},
        // {path: 'mobile-signin', loadChildren: () =>
        //   import('./pages/mobile-signup/mobile-signup.module').then(
        //     (m) => m.MobileSignupModule
        //   )},
     { path: '', redirectTo: '/home/all-category', pathMatch: 'full' }
];
