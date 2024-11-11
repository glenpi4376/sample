import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TestComponent } from '../../test/test.component';
import { MobileSignupComponent } from './mobile-signup.component';
import { AddMobileComponent } from './add-mobile/add-mobile.component';
import { OtpVerificationComponent } from './otp-verification/otp-verification.component';
const routes: Routes = [
  {path: '', component: MobileSignupComponent,
    children: [
      {path: 'signin', component: AddMobileComponent},
      {path: 'otp-verification', component: OtpVerificationComponent}]
  },
  {path: 'test', component: TestComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MobileSignupRoutingModule { }
