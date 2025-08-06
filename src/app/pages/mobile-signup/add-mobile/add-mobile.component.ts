import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild, AfterViewInit, OnDestroy, ChangeDetectorRef, HostListener, QueryList, ViewChildren } from '@angular/core';
import { Renderer2 } from '@angular/core';

import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';
import { LoaderServiceService } from '../../../components/loader/loader-service.service';

@Component({
  selector: 'app-add-mobile',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add-mobile.component.html',
  styleUrls: ['./add-mobile.component.scss']
})
export class AddMobileComponent  implements OnInit, AfterViewInit, OnDestroy {
  swiper!: Swiper;
  isEmailselected=false;
  email:any;
  phMaxval=0;
  outsideClick=false
  selectedCountryCodeVal:any=''
  dropdownVisible=false;
  countryCode:any;
 countryCodes:any[]=[{code:'+91',codeNumbers:10}]
  phoneNumber = '';
  outsideFieldClick = false;
   outsideEmailClick = false;
  otpValid = false;
  isPhoneNumberValid = false;
  phoneNumberLoginButtonDisabled = true;
  timerDisplay = 'time left: 0:00';
  timerInterval: any;
  resendOtpDisabled = false;
  // Country Code and Phone Number Validation
  @ViewChild('countryCodeRef') countryCodeRef!: ElementRef;
  @ViewChild('countryCodeelt') countryCodeElt!: ElementRef;
  @ViewChild('dropdownRef') dropdownRef!: ElementRef;
  // countryCode = document.querySelector('.country-code');
   dropdown = document.querySelector('.drop-down');
   phoneNumberInput = document.querySelector('.phone-number');
   mobileNumber:any;
   otp: string[] = ['', '', '', ''];
   phoneNumberLoginButton = document.querySelector('.login-mobile-continue-button');
   signUpText = document.querySelector('.signup-login-text');
   OTPWrapper = document.querySelector('.Enter-OTP-wrapper');
   countryValidation1:any[] = [
   { '+91': { minLength: 10, maxLength: 10, errorMessage: 'Please enter a valid 10-digit mobile number for India' }},
   // {'+971': { minLength: 12, maxLength: 12, errorMessage: 'Please enter a valid mobile number for UAE (9-12 digits)'} },
   ]
   lastKeyEvent: string = '';
  isDeletePressed: boolean = false;
  countryValidation: {
  } = {
    '+91': { minLength: 10, maxLength: 10, errorMessage: 'Please enter a valid 10-digit mobile number for India' },
    // '+971': { minLength: 12, maxLength: 12, errorMessage: 'Please enter a valid mobile number for UAE (9-12 digits)' },
    // 'default': { minLength: 10, maxLength: 10, errorMessage: 'Please enter a valid mobile number' }
  };

  // @ViewChild('country-code') countryCodeRef!: ElementRef;
  // @ViewChild('dropdownRef') dropdownRef!: ElementRef;

  private documentClickListener: (() => void) | null = null;

  constructor(private cdRef: ChangeDetectorRef,
    private loaderService: LoaderServiceService,private renderer: Renderer2,private eRef: ElementRef,private router: Router,private http: CommonServiceLayerService,) {}
  userId:any;
  userExists:any;
 userType:any;
  timeLeft:any
   @ViewChild('mobileNumberInput') mobileNumberInputRef!: ElementRef;
  isPageLoaded = false; // Add flag to track page load
  ngOnInit(): void {
    localStorage.setItem('loginType', this.isEmailselected ? "email" : "mobile");
    this.phoneNumberLoginButtonDisabled = true;
    this.outsideFieldClick=false;
    this.getValidationData("+91")
    // Set flag after a small delay to ensure page is loaded
    setTimeout(() => {
      this.isPageLoaded = true;
    }, 100);
    // Initialization logic here
  }


  onLogin(type:any) {
    try {

      let payLoad: any = {};
      if(type=="email"){
        payLoad.phoneNumber = "";
          payLoad.email=this.email
      }
      else{ payLoad.phoneNumber = this.mobileNumber;
          payLoad.email=""
      }
     
      payLoad.loginMethod=type
    




      const request: RequestPayLoadFormat = {

        api: 'GET_USERID_SEND_OTP',

        method: 'post',

        type: 'API',

        loader: true,

        payLoad: payLoad,

        hideErrorMessage: false,
        requiresAuth: false,
      };



      this.http.API_REQUEST(request).subscribe((response: any) => {

        if (response) {
          console.log(response)
          
          // this.otp=;
          
          localStorage.setItem('user_id',response.userId)
          localStorage.setItem('user_type',response.userType)
          this.userId=response.userId;
          this.userExists=response.userExists;
          this.userType=response.userType;
          this.timeLeft=response.otpValidForTimeInSeconds;
          this.onOTPNav()
          // this.startCountdown1();
          // this.onshowOTP();
        } 
      })
    } catch (error) { console.error(error) }

  }
  ngAfterViewInit(): void {
 
    if (document.querySelector('.mySwiper')) {  // Ensure element exists
      this.swiper = new Swiper('.mySwiper', {
        slidesPerView: 'auto',
        spaceBetween: 10,
        modules: [Navigation],
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        loop: false,
        autoplay: {
          delay: 3000,
        },
      });
    }
    // this.swiper = new Swiper('.mySwiper', {
    //   slidesPerView: 1,
    //   spaceBetween: 10,
    //   modules: [Navigation], // ✅ Properly enable Navigation
    //   navigation: {
    //     nextEl: '.swiper-button-next',
    //     prevEl: '.swiper-button-prev',
    //   },
    //   loop: true,
    //   autoplay: {
    //     delay: 3000,
    //   },
    // });
   

}
get countryValidationKeys(): string[] {
  return this.countryValidation1.flatMap(obj => Object.keys(obj));
}
ngOnDestroy(): void {
   if (this.swiper && typeof this.swiper.destroy === 'function') {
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
      if (this.countryCodeElt && this.countryCodeElt.nativeElement) {
        this.countryCodeElt.nativeElement.classList.add('active');
      }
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
  onInputChange() {

    console.log(this.countryCode)
    console.log(Object.keys(this.countryCode))
    let validation = this.getValidationData(String(Object.keys(this.countryCode)[0]));
    if (!validation) return;
    let key = Object.keys(validation)[0]
    validation=validation[key]
    let mobileStr = String(this.mobileNumber);
    if(mobileStr){
    if (mobileStr?.length > validation.maxLength) {
  
      this.mobileNumber = (mobileStr.slice(0, this.phMaxval), this.phMaxval);
     // this.mobileNumber = String(this.mobileNumber).slice(0, validation.maxLength); // Restrict input length
      this.phoneNumberLoginButtonDisabled = true;
    }

    if ((mobileStr?.length) >= validation.minLength && mobileStr[0] !== "0") {
      this.phoneNumberLoginButtonDisabled = false;
    } else {
      if(!this.phoneNumberLoginButtonDisabled){
        
        this.outsideFieldClick = true;
      }
      this.phoneNumberLoginButtonDisabled = true;
      // if (this.countryCodeElt && this.countryCodeElt.nativeElement) {
      //   this.countryCodeElt.nativeElement.classList.add('active');
      // }
    }
  }
  if(!this.phoneNumberLoginButtonDisabled){this.outsideFieldClick=false}
    return this.phoneNumberLoginButtonDisabled;
  
  }
   onKeyDown(event: KeyboardEvent) {
    this.lastKeyEvent = event.key;
    this.isDeletePressed = false; // Reset flag on each keydown

    if (event.key === 'Backspace' || event.key === 'Delete') {
      this.isDeletePressed = true;
      console.log('Delete key pressed (keydown)');
      this.onInputChange();
      // You can perform actions here when the delete key is pressed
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
 
   if(selectedValue=="email"){
    this.isEmailselected=true
    
   }else{
    this.isEmailselected=false
   }
    localStorage.setItem('loginType', this.isEmailselected ? "email" : "mobile");
  }

  // toggleDropdown(): void {
  //  // this.dropdownVisible = !this.dropdownVisible;
  // }

  // Select a country code
  selectCountryCode(code: string): void {
   
    // this.selectedCountryCode = code;
    // this. toggleDropdown()  // Close the dropdown after selection
    this.dropdownVisible = !this.dropdownVisible;
     this.cdRef.detectChanges(); 
     
  }
   goToHome() {
   this.router.navigate(['/home/all-category']);
  }
  onEmailBlur(field: any) {
    
  this.outsideEmailClick = true;
  }
  @HostListener('document:click', ['$event'])
  clickOutside(event: Event): void {
    if (!this.isPageLoaded) return; // Skip if page is not loaded yet

    const clickedInsideMobileInput = this.mobileNumberInputRef?.nativeElement.contains(event.target);

    if (!clickedInsideMobileInput && !this.isEmailselected) {
      console.log('Clicked outside the mobile number input!');
      console.log(this.mobileNumber)
      console.log(this.mobileNumber?.length)
      if (this.mobileNumber===undefined || (this.mobileNumber?.length < 10) ) {
        
        this.outsideFieldClick = true;
      }else if(this.mobileNumber?.length ==10 && this.onInputChange()){
         
        this.outsideFieldClick = true;
      }
      
      // Your logic for clicks outside the input goes here
    }else if(this.phoneNumberLoginButtonDisabled && this.outsideFieldClick){
       
        this.outsideFieldClick = true;
      }else{ this.outsideFieldClick = false; }
    if (this.dropdownVisible ) {
      this.dropdownVisible = !this.dropdownVisible; // Close dropdown if clicked outside
      this.cdRef.detectChanges(); 
    }
  }
  allowOnlyNumbers(event: KeyboardEvent): boolean {
    const charCode = event.which ? event.which : event.keyCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
      return false;
    }
    return true;
  }
  onOTPNav()
  {
   
      this.router.navigate(['/mobile-signin/otp-verification'], {
        queryParams: { type: this.isEmailselected?"email":"mobile", value: this.isEmailselected?this.email:this.mobileNumber,countryCode:this.selectedCountryCodeVal,userExist:this.userExists }
      });
    
  }
}