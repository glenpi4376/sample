import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-otp-verification',
   standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './otp-verification.component.html',
  styleUrl: './otp-verification.component.scss'
})
export class OtpVerificationComponent {
    constructor(private router: Router) {}
    disabled="is-disabled"
    timerMessage:any=" ";
    otpInputs: string[] = ['', '', '', ''];
    isOtpValid: boolean = false;
    timer: number = 30;
    interval: any;
    isResendDisabled: boolean = true;
  
    ngOnInit(): void {
      this.startTimer();
    }
  
    ngOnDestroy(): void {
      if (this.interval) {
        clearInterval(this.interval);
      }
    }
  onResentOtp(){
    this.timerMessage=' '
    this.startTimer();
  }
    onInputChange(event: any, index: number): void {
      const input = event.target.value;
      if (input.length === 1 && index < this.otpInputs.length - 1) {
        (document.getElementById(`digit-${index + 2}`) as HTMLInputElement)?.focus();
      }
      this.otpInputs[index] = input;
      this.validateOtp();
    }
  
    validateOtp(): void {
      this.isOtpValid = this.otpInputs.every(digit => digit.length === 1);
    }
    startTimer(): void {
      if (this.interval) {
        clearInterval(this.interval);
      }
      this.timer = 5;
      this.isResendDisabled = true;
      this.timerMessage = " ";
      this.interval = setInterval(() => {
        if (this.timer > 0) {
          
          this.timer--;
          this.timerMessage = `Time Left 0:${this.timer < 10 ? '0' + this.timer : this.timer}`;
        } else {
          this.isResendDisabled = false;
          clearInterval(this.interval);
          this.timerMessage = "Time Expired";
        }
      }, 1000);
    }
  
    resendOtp(): void {
      if (!this.isResendDisabled) {
        this.startTimer();
        // Logic to resend OTP
      }
    }
  onloginClick(){
    this.router.navigateByUrl('/mobile-signin/signin')
  }
}
