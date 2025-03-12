import { Component } from '@angular/core';
import { IwPhoneNumberComponent } from '../../../components/iw-phone-number/iw-phone-number.component';
import { IwButtonComponent } from '../../../components/iw-button/iw-button.component';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';

@Component({
  selector: 'app-add-mobile',
  standalone: true,
  imports: [IwPhoneNumberComponent, IwButtonComponent, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add-mobile.component.html',
  styleUrls: ['./add-mobile.component.scss']
})
export class AddMobileComponent {
  isSubmitted = false;
  showOtpPage = false;
  otp:any;
  userId:any;
  userExists:Boolean=false;
  userType:string=''
  type = 1;
  // Initialize these as empty strings
  codeModel1: string = ''; 
  codeModel2: string = '';
  codeModel3: string = '';
  codeModel4: string = '';

  counter: number = 160;
  timeLeft: number = 0; // 2 minutes in seconds
  minutes: number = 0;
  seconds: number = 0;
  private interval: any;
  mobilevalidationForm: FormGroup;
  otpvalidationForm: FormGroup;
  isMobileSubmitted=false;

  constructor(
    private formBuilder: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private http: CommonServiceLayerService,
    private router: Router
  ) {
    this.mobilevalidationForm = this.formBuilder.group({
      mobileNo: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    });
    this.otpvalidationForm = this.formBuilder.group({
      code1: ['', [Validators.required]],
      code2: ['', [Validators.required]],
      code3: ['', [Validators.required]],
      code4: ['', [Validators.required]],
    });
  }
  ngOnInit(): void {
    
    this.startCountdown();
    this.startCountdown1();
  }
  onMobileNoSubmit(){
    
    this.isMobileSubmitted=true;
    if(!this.mobilevalidationForm.invalid)
    {
    this.getMobileOtp(this.mobilevalidationForm.value.mobileNo)
    }
  
  
  }
  onOTPSubmit(){
    
    console.log(this.otpvalidationForm)
    if(!this.otpvalidationForm.invalid){
    console.log(this.otpvalidationForm)
    try {
this.otp=(this.otpvalidationForm.value.code1).toString()+(this.otpvalidationForm.value.code2).toString()+(this.otpvalidationForm.value.code3).toString()+(this.otpvalidationForm.value.code4).toString();
console.log(this.otp)     
let payLoad: any = {};
      payLoad.userId = this.userId;
      payLoad.userType = this.userType;
      payLoad.userExists = this.userExists;
      payLoad.phoneNumber=this.mobilevalidationForm.value.mobileNo
      payLoad.otp = this.otp;
      payLoad.email=""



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
          response.otpValidForTimeInSeconds
          console.log(response)
          localStorage.setItem('access_token',response.token)
          localStorage.setItem('user_id',this.userId)
          localStorage.setItem('user_type',this.userType)
          localStorage.setItem('isLoggedin','true')
         this.router.navigate(['/home/all-category']);
        } 
      })
    } catch (error) { console.error(error) }
  }else{
    alert("code not valid")
  }
  }

  onInput(event: any, index: number): void {
    const inputValue = event.target.value;

    // Ensure only one digit is entered
    if (inputValue.length > 1) {
      event.target.value = inputValue.slice(0, 1); // Keep only the first digit
    }

    // Move to the next input field when the user types
    if (inputValue && index < 3) {
      const nextInput = document.querySelector(`#code${index + 2}`) as HTMLInputElement;
      if (nextInput) {
        nextInput.focus();
      }
    }
  }
  onKeydown(event: KeyboardEvent, index: number): void {
    // If the backspace key is pressed, allow the value to be deleted
    if (event.key === 'Backspace') {
      // Prevent backspace behavior to avoid navigating away
      event.preventDefault();

      const currentInput = document.querySelector(`#code${index + 1}`) as HTMLInputElement;

      // Allow the user to delete the value in the current input field
      if (currentInput && currentInput.value.length === 1) {
        currentInput.value = '';  // Delete the current value
      }
    }
  }


  getMobileOtp(mobileNo:any) {
    try {

      let payLoad: any = {};
      payLoad.phoneNumber = mobileNo;
      payLoad.loginMethod="mobile"
      payLoad.email=""




      const request: RequestPayLoadFormat = {

        api: 'GET_USERID_SEND_OTP',

        method: 'post',

        type: 'API',

        loader: true,

        payLoad: payLoad,

        hideErrorMessage: false
      };



      this.http.API_REQUEST(request).subscribe((response: any) => {


        if (response) {
          console.log(response)
          
          // this.otp=;
          this.userId=response.userId;
          this.userExists=response.userExists;
          this.userType=response.userType;
          this.timeLeft=response.otpValidForTimeInSeconds;
          this.startCountdown1();
          this.onshowOTP();
        } 
      })
    } catch (error) { console.error(error) }

  }
  startCountdown1(): void {
    this.interval = setInterval(() => {
      if (this.timeLeft > 0) {
        this.timeLeft--; // Decrement time in seconds
        this.minutes = Math.floor(this.timeLeft / 60);
        this.seconds = this.timeLeft % 60;
      } else {
        clearInterval(this.interval); // Stop countdown when time reaches 0
      }
    }, 1000);
  }

  onshowOTP() {
    this.showOtpPage = true;
  }

  limitInputLength(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    if (inputElement.value.length > 1) {
      inputElement.value = inputElement.value.slice(0, 1); // Limit input length to 1 character
    }
  }
gotoHome(){
  this.router.navigate(['/home/all-category']);
}
  startCountdown(): void {
    this.interval = setInterval(() => {
      if (this.counter > 0) {
        this.counter--;
      } else {
        clearInterval(this.interval); // Stop countdown when it reaches 0
      }
    }, 1000);
  }
}
