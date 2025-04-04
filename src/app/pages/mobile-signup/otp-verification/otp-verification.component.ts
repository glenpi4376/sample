import { CommonModule } from '@angular/common';
import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-otp-verification',
   standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './otp-verification.component.html',
  styleUrl: './otp-verification.component.scss'
})
export class OtpVerificationComponent {
  constructor(private router: Router,private route: ActivatedRoute) {}
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  otpContinueBtn!: HTMLButtonElement | null;
  otperrorMsg!: HTMLElement | null;
  timerMessage: string = '';
  otp: string[] = ['', '', '', ''];
  isOtpValid: boolean = false;
  timer: number = 30;
  interval: any;
  isResendDisabled: boolean = true;


  ngOnInit(): void {
    this.startTimer();
    this.route.queryParams.subscribe(params => {
      console.log(params); // { phone: '1234567890', countryCode: '+91' }
      const type = params['type'];
      const value = params['value'];
      const countryCode = params['countryCode'];
      console.log(type,value,countryCode)
    });
  }

  ngOnDestroy(): void {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  onKeyUp(event: KeyboardEvent, index: number): void {
    const input = event.target as HTMLInputElement;
    const value = input.value;
debugger;
    if (/^\d$/.test(value)) {
      this.otp[index] = value;
      if (index < this.otp.length - 1) {
        this.otpInputs.toArray()[index + 1].nativeElement.focus();
      }
    } else {
      this.otp[index] = '';
    }

    if (event.key === 'Backspace' && index > 0) {
      this.otpInputs.toArray()[index - 1].nativeElement.focus();
    }

    this.validateOtp();
  }



  validateOtp(): void {
    this.isOtpValid = this.otp.every(digit => digit.length === 1);
  }

  startTimer(): void {
    if (this.interval) {
      clearInterval(this.interval);
    }
    this.timer = 30;
    this.isResendDisabled = true;
    this.timerMessage = '';

    this.interval = setInterval(() => {
      if (this.timer > 0) {
        this.timer--;
        this.timerMessage = `Time Left 0:${this.timer < 10 ? '0' + this.timer : this.timer}`;
      } else {
        this.isResendDisabled = false;
        clearInterval(this.interval);
        this.timerMessage = 'Time Expired';
      }
    }, 1000);
  }

  onResendOtp(): void {
    if (!this.isResendDisabled) {
      this.startTimer();
      // Add logic to resend OTP here
    }
  }

  onloginClick(): void {
    this.router.navigateByUrl('/mobile-signin/signin');
  }
  onInputChange(event: Event, index: number): void {
    debugger
    debugger;
    const inputElement = event.target as HTMLInputElement
    const input = inputElement.value;

    // Allow only digits
    if (!/^\d$/.test(input)) {
      inputElement.value = ''; // Clear the input if it's not a digit
      return;
    }
  
    this.otp[index] = input;
    if (input.length === 1 && index < this.otp.length - 1) {
      this.otpInputs.toArray()[index + 1].nativeElement.focus();
    }
    this.otp[index] = input;
    this.validateOtp();
  }

  onPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const pastedData = event.clipboardData?.getData('text') || '';
  
    if (/^\d+$/.test(pastedData) && pastedData.length === this.otp.length) {
      const digits = pastedData.split('');
      this.otp = digits; // Update OTP array
  
      this.otpInputs.forEach((input, index) => {
        input.nativeElement.value = digits[index] || '';
        input.nativeElement.classList.add('filled');
      });
  
      this.validateOtp();
    }
  }
  
  ngAfterViewInit(): void {
    this.otpContinueBtn = document.querySelector('.otp-continue-button') as HTMLButtonElement;
    this.otperrorMsg = document.querySelector('.otp-invalid-message') as HTMLElement;
    
    this.otpContinueBtn?.setAttribute("disabled", "true");
  }

}