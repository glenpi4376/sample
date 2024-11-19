import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddMobileComponent } from './add-mobile/add-mobile.component';
import { OtpVerificationComponent } from './otp-verification/otp-verification.component';
import { MobileSignupRoutingModule } from './mobile-signup-routing.module';
import { RouterModule } from '@angular/router';
import { IwPhoneNumberComponent } from '../../components/iw-phone-number/iw-phone-number.component';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    MobileSignupRoutingModule  ,
    RouterModule,
    
  ]
})
export class MobileSignupModule { }
