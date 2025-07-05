import { CommonModule } from '@angular/common';
import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';
import { LoaderServiceService } from '../../../components/loader/loader-service.service';

@Component({
  selector: 'app-otp-verification',
   standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './otp-verification.component.html',
  styleUrl: './otp-verification.component.scss'
})
export class OtpVerificationComponent {
  constructor(private router: Router,
    private loaderService: LoaderServiceService,private route: ActivatedRoute,private http: CommonServiceLayerService) {}
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  otpContinueBtn!: HTMLButtonElement | null;
  isSubmitted=false;
  isOTPSubmitDisabled=true;
  otperrorMsg!: HTMLElement | null;
  timerMessage: string = '';
  otp: string[] = ['', '', '', ''];
  isOtpValid: boolean = false;
  isOtpResponse=false;
  timer: number = 120;
  interval: any;
  timeLeft: any;
  isResendDisabled: boolean = true;
   type :any;
       value : any;
       countryCode :any;
       userExist:any;
  swiper: Swiper | undefined;

  ngOnInit(): void {
    this.startTimer();
    this.route.queryParams.subscribe(params => {
      console.log(params); // { phone: '1234567890', countryCode: '+91' }
     this.type = params['type'];
     this.value = params['value'];
      this.countryCode = params['countryCode'];
      this.userExist=params['userExist']
      // console.log(type,value,countryCode)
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

    // Alert when removing value from input
    if (event.key === 'Backspace' && value === '') {
      this.isOtpResponse = false;
      const inputs = document.querySelectorAll<HTMLInputElement>('.otp-input');
      inputs.forEach(input => input.classList.remove('border-danger'));
    }

    const isFullyFilled = this.otp.every(digit => /^\d$/.test(digit));
    if(isFullyFilled){
     
      this.validateOtp()
    }else{
      if(this.isOtpResponse){
      this.isOtpValid=false;
      const inputs = document.querySelectorAll<HTMLInputElement>('.otp-input');
  
      inputs.forEach(input => input.classList.add('border-danger'));
    }
    
    }
  }

  goToHome() {
    this.router.navigate(['/home/all-category']);
   }


startTimer(): void {
  if (this.interval) {
    clearInterval(this.interval);
  }
  this.timer = 120;
  this.isResendDisabled = true;
  this.timerMessage = '';

  this.interval = setInterval(() => {
    if (this.timer > 0) {
      this.timer--;

      const minutes = Math.floor(this.timer / 60);
      const seconds = this.timer % 60;
      this.timerMessage = `Time Left ${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
    } else {
      this.isResendDisabled = false;
      clearInterval(this.interval);
      this.timerMessage = '';
    }
  }, 1000);
}

  onResendOtp(): void {
  
   this.isOtpResponse=false;
    this.isSubmitted=false;
    if (!this.isResendDisabled) {
      this.resendOtp()
      // this.validateOtp();
      //this.isOTPSubmitDisabled=false;
      this.startTimer();
      // Add logic to resend OTP here
    }
  }

  onloginClick(): void {
    this.router.navigateByUrl('/mobile-signin/signin');
  }
  onInputChange(event: Event, index: number): void {
    
 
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
    const isFullyFilled = this.otp.every(digit => /^\d$/.test(digit));
    
    if(isFullyFilled){

      this.validateOtp() 
    }else{
      this.isOtpValid=false;
    }
  }
OnOTPSubmit(){
  
  this.router.navigate(['/home/all-category']);
  // this.isSubmitted=true
  // const isFullyFilled = this.otp.every(digit => /^\d$/.test(digit));
  // if(isFullyFilled){
  //   this.validateOtp();
  //   }
}
  resendOtp() {
    // Clear OTP array
    this.otp = ['', '', '', ''];
    
    // Clear input fields
    const inputs = document.querySelectorAll<HTMLInputElement>('.otp-input');
    inputs.forEach(input => {
      input.value = '';
      input.classList.remove('border-danger');
    });

    try {
      let payLoad: any = {};
      if(this.type=="email"){
        payLoad.phoneNumber = "";
          payLoad.email=this.value
      }
      else{ payLoad.phoneNumber = this.value;
          payLoad.email=""
      }
     
      payLoad.loginMethod=this.type
    




      const request: RequestPayLoadFormat = {

        api: 'GET_USERID_SEND_OTP',

        method: 'post',

        type: 'API',

        loader: true,

        payLoad: payLoad,

        hideErrorMessage: false
      };



      this.http.API_REQUEST(request).subscribe({
        next: (response: any) => {
          if (response) {
            console.log(response)
            localStorage.setItem('user_id',response.userId)
            localStorage.setItem('user_type',response.userType)
            this.userExist=response.userExists;
            this.type=response.userType;
            this.timeLeft=response.otpValidForTimeInSeconds;
          }
        },
        error: (error) => console.error(error)
      });
    } catch (error) { console.error(error) }

  }
  onPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const pastedData = event.clipboardData?.getData('text').trim() || '';
  
    if (/^\d+$/.test(pastedData) && pastedData.length === this.otp.length) {
      const digits = pastedData.split('');
      this.otp = digits; // Update OTP array
  
      this.otpInputs.forEach((input, index) => {
        input.nativeElement.value = digits[index] || '';
        input.nativeElement.classList.add('filled');
      });
      const isFullyFilled = this.otp.every(digit => /^\d$/.test(digit));
      
      if(isFullyFilled){
      
        this.validateOtp()
        
      }
    //  this.isOTPSubmitDisabled=false;
      // this.validateOtp();
    }
  }
  
  ngAfterViewInit(): void {
    this.otpContinueBtn = document.querySelector('.otp-continue-button') as HTMLButtonElement;
    this.otperrorMsg = document.querySelector('.otp-invalid-message') as HTMLElement;
    
    this.otpContinueBtn?.setAttribute("disabled", "true");
      if (document.querySelector('.mySwiper')) {  // Ensure element exists
          this.swiper = new Swiper('.mySwiper', {
            slidesPerView: 'auto',
            spaceBetween: 10,
            modules: [Navigation],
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
  }
  validateOtp(){
  
   
    try {
console.log(this.otp)     

let payLoad: any = {};
      payLoad.userId = localStorage.getItem('user_id');
      payLoad.userType = localStorage.getItem('user_type');
      payLoad.userExists = this.userExist;
    
      payLoad.otp =this.otp.join('');;
      if(this.type=="email"){
          payLoad.email=this.value;
          payLoad.phoneNumber=""
      }
        else{
          payLoad.email="" ;
          payLoad.phoneNumber=this.value
        }
      
    


this.isSubmitted=true;
      const request: RequestPayLoadFormat = {

        api: 'VERIFY_OTP',

        method: 'post',

        type: 'API',

        loader: true,

        payLoad: payLoad,

        hideErrorMessage: false,
        requiresAuth:false
      };



      this.http.API_REQUEST(request).subscribe((response: any) => {

this.isOtpResponse=true;
        if (response.token) {
          
         
            this.isOtpValid = true;
          
            this.isOTPSubmitDisabled=false;
          response.otpValidForTimeInSeconds
          console.log(response)
           const inputs = document.querySelectorAll<HTMLInputElement>('.otp-input');
  
          inputs.forEach(input => input.classList.remove('border-danger'));
          localStorage.setItem('access_token',response.token)
          
          localStorage.setItem('isLoggedin','true')
        //  this.router.navigate(['/home/all-category']);
        } else{
         
          this.isOtpValid = false;
          const inputs = document.querySelectorAll<HTMLInputElement>('.otp-input');
  
          inputs.forEach(input => input.classList.add('border-danger'));
        }
      }, (error: any) => {    
        this.isOtpResponse=true
        this.isOtpValid = false;
        const inputs = document.querySelectorAll<HTMLInputElement>('.otp-input');

        inputs.forEach(input => input.classList.add('border-danger')); })
    } catch (error) {  
    this.isOtpResponse=true;
      this.isOtpValid = false; 
      const inputs = document.querySelectorAll<HTMLInputElement>('.otp-input');
  
      inputs.forEach(input => input.classList.add('border-danger'));console.error(error) }
  
  }
}