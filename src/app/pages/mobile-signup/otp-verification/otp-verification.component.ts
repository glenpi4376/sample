import { CommonModule } from '@angular/common';
import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';

@Component({
  selector: 'app-otp-verification',
   standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './otp-verification.component.html',
  styleUrl: './otp-verification.component.scss'
})
export class OtpVerificationComponent {
  constructor(private router: Router,private route: ActivatedRoute,private http: CommonServiceLayerService) {}
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
  otpContinueBtn!: HTMLButtonElement | null;
  isSubmitted=false;
  isOTPSubmitDisabled=true;
  otperrorMsg!: HTMLElement | null;
  timerMessage: string = '';
  otp: string[] = ['', '', '', ''];
  isOtpValid: boolean = false;
  timer: number = 30;
  interval: any;
  isResendDisabled: boolean = true;
   type :any;
       value : any;
       countryCode :any;
       userExist:any;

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
    const isFullyFilled = this.otp.every(digit => /^\d$/.test(digit));
    if(isFullyFilled){
     
      this.validateOtp()
    }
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
   
    this.isSubmitted=true;
    if (!this.isResendDisabled) {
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

        hideErrorMessage: false
      };



      this.http.API_REQUEST(request).subscribe((response: any) => {


        if (response.token) {
          
         
            this.isOtpValid = true;
          
            this.isOTPSubmitDisabled=false;
          response.otpValidForTimeInSeconds
          console.log(response)
          localStorage.setItem('access_token',response.token)
          
          localStorage.setItem('isLoggedin','true')
        //  this.router.navigate(['/home/all-category']);
        } else{
          this.isOtpValid = false;
        }
      })
    } catch (error) {    this.isOtpValid = false; console.error(error) }
  
  }
}