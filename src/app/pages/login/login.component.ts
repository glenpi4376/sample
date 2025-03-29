import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild, AfterViewInit, OnDestroy, ChangeDetectorRef, HostListener } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  standalone: true,
    imports: [CommonModule, FormsModule,ReactiveFormsModule],
  
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, AfterViewInit, OnDestroy {
  swiper!: Swiper;
  dropdownVisible=false;
 // countryCode: '+91' | '+971' | string = '+91';
 
  phoneNumber = '';
  otpValue = ['', '', '', ''];
  otpValid = false;
  isPhoneNumberValid = false;
  phoneNumberLoginButtonDisabled = true;
  timerDisplay = 'time left: 0:00';
  timerInterval: any;
  resendOtpDisabled = false;
  // Country Code and Phone Number Validation
  @ViewChild('countryCodeRef') countryCodeRef!: ElementRef;
  @ViewChild('dropdownRef') dropdownRef!: ElementRef;
   countryCode = document.querySelector('.country-code');
   dropdown = document.querySelector('.drop-down');
   phoneNumberInput = document.querySelector('.phone-number');
   phoneNumberLoginButton = document.querySelector('.login-mobile-continue-button');
   signUpText = document.querySelector('.signup-login-text');
   OTPWrapper = document.querySelector('.Enter-OTP-wrapper');
  countryValidation: {
    '+91': { minLength: number; maxLength: number; errorMessage: string };
    '+971': { minLength: number; maxLength: number; errorMessage: string };
    default: { minLength: number; maxLength: number; errorMessage: string };
  } = {
    '+91': { minLength: 10, maxLength: 10, errorMessage: 'Please enter a valid 10-digit mobile number for India' },
    '+971': { minLength: 12, maxLength: 12, errorMessage: 'Please enter a valid mobile number for UAE (9-12 digits)' },
    'default': { minLength: 10, maxLength: 10, errorMessage: 'Please enter a valid mobile number' }
  };

  // @ViewChild('country-code') countryCodeRef!: ElementRef;
  // @ViewChild('dropdownRef') dropdownRef!: ElementRef;

  private documentClickListener: (() => void) | null = null;

  constructor(private cdRef: ChangeDetectorRef,private eRef: ElementRef) {}

  ngOnInit(): void {
    // Initialization logic here
  }

  ngAfterViewInit(): void {
    this.swiper = new Swiper('.mySwiper', {
      slidesPerView: 1,
      spaceBetween: 10,
      modules: [Navigation], // ✅ Properly enable Navigation
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      loop: true,
      autoplay: {
        delay: 3000,
      },
    });
   

}

 
    ngOnDestroy(): void {
      if (this.swiper) {
        this.swiper.destroy(true, true);
      }
    }
  

  private removeDocumentClickListener(): void {
    if (this.documentClickListener) {
      // Need to get the actual listener function to remove it
      const listener = () => {
        // const countryCodeElement = this.countryCodeRef.nativeElement;
        // const dropdownElement = this.dropdownRef.nativeElement;
        document.removeEventListener('click', listener); // Remove itself
        // if (dropdownElement && !countryCodeElement.contains(event?.target as Node) && !dropdownElement.contains(event?.target as Node) && dropdownElement.classList.contains('show')) {
        //   dropdownElement.classList.remove('show');
        // }
      };
      document.removeEventListener('click', listener);
      this.documentClickListener = null;
    }
  }


  // Phone Number Validation
  // onPhoneNumberInputChange(): void {
  //  // const validationRules = this.countryValidation[this.countryCode as keyof typeof this.countryValidation] || this.countryValidation['default'];

  //   if (this.phoneNumber.length > validationRules.maxLength) {
  //     this.phoneNumber = this.phoneNumber.slice(0, validationRules.maxLength);
  //   }

  //   if (this.phoneNumber.length >= validationRules.minLength) {
  //     this.phoneNumberLoginButtonDisabled = false;
  //   } else {
  //     this.phoneNumberLoginButtonDisabled = true;
  //   }
  // }

  // Country Code Dropdown Toggle
  toggleDropdown(event:any): void {
    debugger;
   // this.dropdownRef.nativeElement.classList.toggle('show');
   event?.stopPropagation();
    this.dropdownVisible = !this.dropdownVisible;
  }

  // onCountryCodeSelect(selectedCode: '+91' | '+971' | string): void {
  //   this.countryCode = selectedCode;
  //   this.phoneNumber = '';
  //   this.phoneNumberLoginButtonDisabled = true;
  //   this.dropdownRef.nativeElement.classList.remove('show'); // Close dropdown after selection
  // }

  // Phone Number Login Button Click
  onPhoneNumberLoginClick(): void {
    // ...
  }

  // OTP Input Logic
  onOtpInputChange(index: number): void {
    // ...
  }

  onOtpInputFocus(index: number): void {
    // ...
  }

  // OTP Timer Logic
  startOtpTimer(): void {
    // ...
  }

  // Resend OTP
  resendOtp(): void {
    // ...
  }

  // Email Validation
  onEmailInputChange(email: string): void {
    // ...
  }

  // Toggle Div Visibility based on Radio Selection
  toggleDivs(selectedValue: string): void {
    // ...
  }

  // toggleDropdown(): void {
  //  // this.dropdownVisible = !this.dropdownVisible;
  // }

  // Select a country code
  selectCountryCode(code: string): void {
    debugger;
    // this.selectedCountryCode = code;
    // this. toggleDropdown()  // Close the dropdown after selection
    this.dropdownVisible = !this.dropdownVisible;
     this.cdRef.detectChanges(); 
     
  }
  @HostListener('document:click', ['$event'])
  clickOutside(event: Event): void {
    if (this.dropdownVisible ) {
      this.dropdownVisible = !this.dropdownVisible; // Close dropdown if clicked outside
      this.cdRef.detectChanges(); 
    }
  }
}