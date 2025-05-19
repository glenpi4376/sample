import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild, AfterViewInit, OnDestroy, ChangeDetectorRef, HostListener } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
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
  phMaxval=0;
  selectedCountryCodeVal:any=''
  dropdownVisible=false;
  countryCode1:any;
 countryCodes:any[]=[{code:'+92',codeNumbers:10},{code:'+972',codeNumbers:12}]
  phoneNumber = '';
  otpValue = ['', '', '', ''];
  otpValid = false;
  isPhoneNumberValid = false;
  phoneNumberLoginButtonDisabled = true;
  timerDisplay = 'time left: 0:00';
  timerInterval: any;
  resendOtpDisabled = false;
  // Country Code and Phone Number Validation
  @ViewChild('countryCodeRef') countryCodeElement!: ElementRef;
  @ViewChild('dropdownRef') dropdownRef!: ElementRef;
   countryCode = document.querySelector('.country-code');
   phoneNumberLoginButton = document.querySelector('.login-mobile-continue-button');
   mobileWrapper = document.querySelector('.mobile-wrapper');
   dropdown = document.querySelector('.drop-down');
   phoneNumberInput = document.querySelector('.phone-number');
   mobileNumber:any;
    signUpText = document.querySelector('.signup-login-text');
   OTPWrapper = document.querySelector('.Enter-OTP-wrapper');
   countryValidation1:any[] = [
   { '+91': { minLength: 10, maxLength: 10, errorMessage: 'Please enter a valid 10-digit mobile number for India' }},
    {'+972': { minLength: 12, maxLength: 12, errorMessage: 'Please enter a valid mobile number for UAE (9-12 digits)'} },
   ]
  countryValidation: {
  } = {
    '+91': { minLength: 10, maxLength: 10, errorMessage: 'Please enter a valid 10-digit mobile number for India' },
    '+972': { minLength: 12, maxLength: 12, errorMessage: 'Please enter a valid mobile number for UAE (9-12 digits)' },
    'default': { minLength: 10, maxLength: 10, errorMessage: 'Please enter a valid mobile number' }
  };

  // @ViewChild('country-code') countryCodeRef!: ElementRef;
  // @ViewChild('dropdownRef') dropdownRef!: ElementRef;

  private documentClickListener: (() => void) | null = null;

  constructor(private cdRef: ChangeDetectorRef,private eRef: ElementRef,private router: Router) {}

  ngOnInit(): void {
    this.getValidationData("+91");
  
    document.querySelectorAll('.drop-down-value').forEach((item) => {
      item.addEventListener('click', (e) => {
        const target = e.target as HTMLElement;
        const selectedCode = target?.textContent?.trim() || '';
  
        if (this.countryCode) {
          this.countryCode.textContent = selectedCode;
          this.countryCode.classList.add('active');
        }
  
        this.dropdown?.classList.remove('active');
  
        // Correct typing for phoneNumberInput
        const inputElement = this.phoneNumberInput as HTMLInputElement;
        if (inputElement) {
          inputElement.value = '';
        }
  
        // Correct typing for phoneNumberLoginButton
        const buttonElement = this.phoneNumberLoginButton as HTMLButtonElement;
        if (buttonElement) {
          buttonElement.disabled = true;
          buttonElement.classList.remove('active');
        }
      });
    });
    
  }
  
  
  goToHome() {
   this.router.navigate(['/home/all-category']);
  }

  ngAfterViewInit(): void {
    const swiper = new Swiper('.mySwiper', {
      slidesPerView: 1,
      spaceBetween: 10,
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      loop: true,
      autoplay: {
        delay: 3000,
      },
      autoHeight: true,  // Automatically adjust height based on the slide's content
    });
    
   

}
get countryValidationKeys(): string[] {
  return this.countryValidation1.flatMap(obj => Object.keys(obj));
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
  getValidationData(key: string,type?:any): any {
    
  
    this.selectedCountryCodeVal=key;
    if(type=="click"){
      this.mobileNumber=""
    }
    
    const countryCode = this.countryValidation1.find(obj => obj[key]);
    if(countryCode){
      this.phMaxval=countryCode[key].maxLength
      if(countryCode[key].minLength != countryCode[key].maxLength ){
        countryCode[key].errorMessage= "Please enter a valid "+countryCode[key].minLength+" digit mobile number"
    }else{
      countryCode[key].errorMessage="Please enter a valid mobile number  ( "+countryCode[key].minLength+" digits)"+countryCode[key].maxLength
    }
  }
    else{
      countryCode[key].errorMessage=null
    }
    this.countryCode=countryCode
    return countryCode; 
  }// Return values if key exists, else return null
  
  // Phone Number Validation
  onInputChange(): void {
    
    console.log(this.countryCode)
    console.log(Object.keys(this.countryCode1))
    let validation = this.getValidationData(String(Object.keys(this.countryCode1)[0]));
    if (!validation) return;
    let key = Object.keys(validation)[0]
    validation=validation[key]
    let mobileStr = String(this.mobileNumber);
    if (mobileStr.length > validation.maxLength) {
      
      this.mobileNumber = (mobileStr.slice(0, this.phMaxval), this.phMaxval);
     // this.mobileNumber = String(this.mobileNumber).slice(0, validation.maxLength); // Restrict input length
      this.phoneNumberLoginButtonDisabled = true;
    }

    if ((mobileStr.length) >= validation.minLength) {
      this.phoneNumberLoginButtonDisabled = false;
    } else {
      this.phoneNumberLoginButtonDisabled = true;
    }
  }

  // Country Code Dropdown Toggle
  toggleDropdown(event:any): void {
    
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
    
    // this.selectedCountryCode = code;
    // this. toggleDropdown()  // Close the dropdown after selection
    this.dropdownVisible = !this.dropdownVisible;
    this.countryCodeElement.nativeElement.classList.add('active');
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