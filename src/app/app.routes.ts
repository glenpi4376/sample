import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { TestComponent } from './test/test.component';
import { AdminComponent } from './pages/admin/admin.component';
import { MobileSignupComponent } from './pages/mobile-signup/mobile-signup.component';
import { LoginComponent } from './pages/login/login.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { TermsOfPtUseComponent } from './terms-of-pt-use/terms-of-pt-use.component';

export const appRoutes: Routes = [
  { path: '', loadChildren: () =>
        import('./pages/home/home.module').then(
          (m) => m.HomeModule
        )},
    { path: 'test', component:TestComponent },
    { path: 'admin', component:AdminComponent },
     { path: 'privacy_policy', component:PrivacyPolicyComponent },
      { path: 'terms_of_platform_use', component:TermsOfPtUseComponent },
    { path: 'login', component:LoginComponent },
    // { path: '', redirectTo: 'home',pathMatch:'full' },
   { path: 'home', loadChildren: () =>
        import('./pages/home/home.module').then(
          (m) => m.HomeModule
        )},
        {path: 'mobile-signin', loadChildren: () =>
          import('./pages/mobile-signup/mobile-signup.module').then(
            (m) => m.MobileSignupModule
          )},
     { path: '', redirectTo: '/home/all-category', pathMatch: 'full' }
];
