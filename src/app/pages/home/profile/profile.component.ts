import { Component, ElementRef, QueryList, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { IwFileUploadComponent } from '../../../components/iw-file-upload/iw-file-upload.component';

import { NgSelectModule } from '@ng-select/ng-select';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FooterComponent } from '../../../components/footer/footer.component';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';
import { AppComponent } from '../../../app.component';
import { Router } from '@angular/router';


@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, IwFileUploadComponent,FormsModule, ReactiveFormsModule,NgSelectModule,  NgbModule,FooterComponent],
   
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  ismobileLogin: boolean = false;
  @ViewChild('bodyTplLogin') bodyTplLogin!: TemplateRef<any>;
@ViewChild('footerTplLogin') footerTplLogin!: TemplateRef<any>;

  isloginValueChanged: boolean = false;
  loginEmail:any=''
  loginMobile:any=''
  loginfullname:any=""
  loginwhatapp:any=""
  loginwhatappcode:any=""
  loginMobilecode:any=""
  isCheckboxDisabled=false;
    @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;
    @ViewChildren('otpInputOther') otpInputsOther!: QueryList<ElementRef>;
    otpContinueBtn!: HTMLButtonElement | null;
    isLoginModeOTPValidated=true;
    isOtherLoginModeOTPValidated=true;
    isSubmitted=false;
    showOtherOtpOption=false
    isOTPSubmitDisabled=true;
    isContinueDisabled=false;
    sameAsMobile="sameAsMobile"
    isSameasMobileChecked=false;
    otperrorMsg!: HTMLElement | null;
    timerMessage: string = '';
    otp: string[] = ['', '', '', ''];
       otpOther: string[] = ['', '', '', ''];
    isOtpValid: boolean = false;
    isOtpResponse=false;
    isOtherMandatoryFieldEdited = false;
     isOtherOTPSubmitDisabled=true;
     isOtherMandatoryFieldVal=''
      otpContinueBtnOther!: HTMLButtonElement | null;
    otherotperrorMsg!: HTMLElement | null;
    othertimerMessage: string = '';
    otherotp: string[] = ['', '', '', ''];
    isOtpValidOther: boolean = false;
    isOtpResponseOther=false;
    othershowSuccess=true;
     timer: number = 120;
    interval: any;
    othertimeLeft: any;
    isResendDisabledOther: boolean = true;
    timerOther: number = 120;
    intervalOther: any;
    showSuccess=true;
    timeLeft: any;
    isResendDisabled: boolean = true;
      dropdownVisible = false;
  isProfileEditEnabled = false;
   profileForm!: FormGroup;
  countryValidation1: any[] = [
    { '+91': { minLength: 10, maxLength: 10, errorMessage: 'Please enter a valid 10-digit mobile number for India' } },
 //    {'+971': { minLength: 12, maxLength: 12, errorMessage: 'Please enter a valid mobile number for UAE (9-12 digits)'} },
  ];
  isMobileDropdownOpen = false;
  selectedMobileCode = '+91';
  isWhatsappDropdownOpen = false;
  selectedWhatsappCode = '+91';
 type :any;
       value : any;
  mobileDropdownId = 'mobile-dropdown';
  whatsappDropdownId = 'whatsapp-dropdown';
  constructor(
    private http: CommonServiceLayerService,
     private appComponent: AppComponent, 
         private overlayService: CommonServiceLayerService ,
         private router: Router
  ) {
    this.profileForm = new FormGroup({
      fullName: new FormControl({ value: '', disabled: true }, []),
      mobileCode: new FormControl({ value: this.selectedMobileCode, disabled: true }, []),
      mobileNumber: new FormControl({ value: '', disabled: true }, []),
      email: new FormControl({ value: '', disabled: true }, [Validators.pattern('[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')]),
      whatsappCode: new FormControl({ value: this.selectedWhatsappCode, disabled: true }, []),
      whatsappNumber: new FormControl({ value: '', disabled: true }, []),
    });
    // Set initial mobile and whatsapp number validators
    this.setMobileNumberValidators(this.selectedMobileCode);
    this.setWhatsappNumberValidators(this.selectedWhatsappCode);
  }

  ngOnInit() {
    console.log('ngOnInit called in ProfileComponent');
    
  this.ismobileLogin = (localStorage.getItem('loginType') === 'mobile')?true:false;
    
    this.getProfileData();
    document.addEventListener('click', this.handleDocumentClick.bind(this));
  }
  getMobileNumberMaxLength(): number {
    const code = this.profileForm.get('mobileCode')?.value;
    const validationObj = this.countryValidation1.find(obj => obj[code]);
    return validationObj ? validationObj[code].maxLength : 10;
  }
  // Prevent typing more than maxLength and non-numeric characters for mobile number
  onMobileNumberInput(event: any) {
    const code = this.profileForm.get('mobileCode')?.value;
    const validationObj = this.countryValidation1.find(obj => obj[code]);
    const maxLength = validationObj ? validationObj[code].maxLength : 10;
    let value = event.target.value;
    // Remove non-numeric characters and enforce maxLength
    let filtered = '';
    for (let i = 0; i < value.length && filtered.length < maxLength; i++) {
      const char = value.charAt(i);
      if (char >= '0' && char <= '9') {
        filtered += char;
      }
    }
    event.target.value = filtered;
    this.profileForm.get('mobileNumber')?.setValue(filtered, { emitEvent: false });
  }

  // Prevent typing more than maxLength and non-numeric characters for whatsapp number
  onWhatsappNumberInput(event: any) {
    const code = this.profileForm.get('whatsappCode')?.value;
    const validationObj = this.countryValidation1.find(obj => obj[code]);
    const maxLength = validationObj ? validationObj[code].maxLength : 10;
    let value = event.target.value;
    // Remove non-numeric characters and enforce maxLength
    let filtered = '';
    for (let i = 0; i < value.length && filtered.length < maxLength; i++) {
      const char = value.charAt(i);
      if (char >= '0' && char <= '9') {
        filtered += char;
      }
    }
    event.target.value = filtered;
    this.profileForm.get('whatsappNumber')?.setValue(filtered, { emitEvent: false });
  }

  // Remove unused profileEditForm, use only profileForm

  get countryValidationKeys(): string[] {
    return this.countryValidation1.flatMap(obj => Object.keys(obj));
  }

  onCloseOverlay() {
    this.overlayService.closeOverlay();
    this.isOtpResponse = false;
    this.isSubmitted = false;
    this.isOTPSubmitDisabled = true;
    this.otp = ['', '', '', ''];
    this.isOtpValid = false;
    this.timerMessage = '';
    this.showSuccess=false;
  }
  onImageupload(event: any) {
    console.log('Image uploaded:', event);
    console.log(event)
    var formData = new FormData();
    formData.append('file', event.target.files[0]);
    // Handle image upload logic here
  }
  mobileDropdownClick(event: MouseEvent) {
  event.stopPropagation();
  if (!this.isMobileDropdownOpen) {
    this.isWhatsappDropdownOpen = false;
  }
  this.isMobileDropdownOpen = !this.isMobileDropdownOpen;
}
 getProfileData() {
    console.log('getProfileData called in ProfileComponent');
    
    try {
      let payLoad: any = {};
      const request: RequestPayLoadFormat = {
        api: 'GET_PROFILE',
        method: 'get',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false,
        requiresAuth: localStorage.getItem("isLoggedin")=="true" // Set to true if authentication is required
      };
      console.log('Request before API_REQUEST:', request);
      
      this.http.API_REQUEST(request).subscribe((response: any) => {
        if (response) {
          console.log('API response received in ProfileComponent:', response);
          this.isCheckboxDisabled=true
          // Bind values
          
          if (response) {
                 this.loginEmail=response.email;
          this.loginMobilecode=response.phoneNumberCode;
          this.loginfullname=response.name;
          this.loginwhatapp=response.whatsapp;
          this.loginwhatappcode=response.whatsappcode
          this.isSameasMobileChecked=response.isSameAsMobile
        
if(!this.ismobileLogin){
  
       this.isOtherMandatoryFieldVal=response.phoneNumber;
            this.profileForm.get('email')?.setValidators([
              Validators.required,
              Validators.email,
              Validators.pattern('[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')
            ]);
            this.profileForm.get('email')?.updateValueAndValidity();
          }       else {
            this.loginMobile=response.phoneNumber;
            this.isOtherMandatoryFieldVal=response.email;
            this.profileForm.get('mobileNumber')?.setValue(response.phoneNumber);
            // Always apply correct validators for mobile number
            const code = this.profileForm.get('mobileCode')?.value;
            this.setMobileNumberValidators(code);
          }
            this.profileForm.get('email')?.setValue(response.email);
              this.profileForm.get('mobileNumber')?.setValue(response.phoneNumber);
            this.profileForm.get('fullName')?.setValue(response.name);
            this.profileForm.get('mobileCode')?.setValue(response.mobileCode || '+91');
            this.profileForm.get('whatsappCode')?.setValue(response.whatsappCode || '+91');
            this.profileForm.get('whatsappNumber')?.setValue(response.whatsAppNumber || '');
          
        }
   
        }
      });
    } catch (error) { console.error(error) }
  }
  updateProfileData() {
    
    console.log('updateProfileData called in ProfileComponent');

    try {
      let payLoad= new FormData();
    let data=  {
    id: localStorage.getItem('user_id'),
    name: this.profileForm.get('fullName')?.value,
    phoneCountryCode: this.profileForm.get('mobileCode')?.value,
    phoneNumber: this.profileForm.get('mobileNumber')?.value,
    whatsAppCountryCode: this.profileForm.get('whatsappCode')?.value,
    whatsAppNumber: this.profileForm.get('whatsappNumber')?.value,
    email: this.profileForm.get('email')?.value,
    userType: localStorage.getItem('user_type') ,
    isSameAsMobile:this.isSameasMobileChecked

   
   
  
}
payLoad.append('profileDetails', JSON.stringify(data));
      const request: RequestPayLoadFormat = {
        api: 'UPDATE_PROFILE',
        method: 'postFile',
        type: 'API',
        loader: true,
        formData: payLoad,
        hideErrorMessage: false,
        requiresAuth: localStorage.getItem("isLoggedin")=="true" // Set to true if authentication is required
      };
      console.log('Request before API_REQUEST:', request);
      
      this.http.API_REQUEST(request).subscribe((response: any) => {
        if (response) {
          console.log('API response received in ProfileComponent:', response);
          
          // Bind values
          
          if (response) {
            this.appComponent.showCustomToast("Profile updated successfully", 'success');

            this.getProfileData()
            this.isProfileEditEnabled = false;

        }
         
        }
      });
    } catch (error) { console.error(error) }
  }
whatsappDropdownClick(event: MouseEvent) {
  event.stopPropagation();
  if (!this.isWhatsappDropdownOpen) {
    this.isMobileDropdownOpen = false;
  }
  this.isWhatsappDropdownOpen = !this.isWhatsappDropdownOpen;
}


  handleDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    // If any dropdown is open and click is outside, close both
    if (this.isMobileDropdownOpen || this.isWhatsappDropdownOpen) {
      // Check if click is inside any dropdown trigger or dropdown
      const mobileTrigger = document.getElementById(this.mobileDropdownId + '-trigger');
      const mobileDropdown = document.getElementById(this.mobileDropdownId);
      const whatsappTrigger = document.getElementById(this.whatsappDropdownId + '-trigger');
      const whatsappDropdown = document.getElementById(this.whatsappDropdownId);
      const isMobileClick = (mobileTrigger && mobileTrigger.contains(target)) || (mobileDropdown && mobileDropdown.contains(target));
      const isWhatsappClick = (whatsappTrigger && whatsappTrigger.contains(target)) || (whatsappDropdown && whatsappDropdown.contains(target));
      if (!isMobileClick) this.isMobileDropdownOpen = false;
      if (!isWhatsappClick) this.isWhatsappDropdownOpen = false;
    }
  }

  enableProfileEdit() {
    this.isProfileEditEnabled = !this.isProfileEditEnabled;
    Object.keys(this.profileForm.controls).forEach(key => {
      const control = this.profileForm.get(key);
      if (this.isProfileEditEnabled) {
        control?.enable();
        this.isCheckboxDisabled=false;
      } else {
        control?.disable();
        this.isCheckboxDisabled=true
      }
    });
    if(!this.isProfileEditEnabled){
      this.getProfileData()
    }
  }

  selectMobileCode(code: string) {
    this.profileForm.get('mobileCode')?.setValue(code);
    this.isMobileDropdownOpen = false;
    this.setMobileNumberValidators(code);

  }



  selectWhatsappCode(code: string) {
    this.profileForm.get('whatsappCode')?.setValue(code);
    this.isWhatsappDropdownOpen = false;
    this.setWhatsappNumberValidators(code);
  }

  setWhatsappNumberValidators(code: string) {
    const validationObj = this.countryValidation1.find(obj => obj[code]);
    if (validationObj) {
      const rules = validationObj[code];
      this.profileForm.get('whatsappNumber')?.setValidators([
        Validators.maxLength(rules.maxLength),
        Validators.minLength(rules.minLength),
        Validators.pattern('^[0-9]*$')
      ]);
      this.profileForm.get('whatsappNumber')?.updateValueAndValidity();
    }
  }
setMobileNumberValidators(code: string) {
    const validationObj = this.countryValidation1.find(obj => obj[code]);
    if (validationObj) {
      const rules = validationObj[code];
      // Use regex to enforce exact length and numeric-only
      const exactLengthPattern = `^[0-9]{${rules.maxLength}}$`;
      this.profileForm.get('mobileNumber')?.setValidators([
        Validators.required,
        Validators.pattern(exactLengthPattern)
      ]);
      this.profileForm.get('mobileNumber')?.updateValueAndValidity();
    }
  }

  toggleDropdown(event: any): void {
    event?.stopPropagation();
    this.dropdownVisible = !this.dropdownVisible;
  }

  onSaveClick() {
     this.updateProfileData()
     this.resetOtp()
     
     this.isLoginModeOTPValidated=false
     this.isOtherLoginModeOTPValidated=false;
     
    
    console.log(this.profileForm)
      if (true) {
   // if (this.profileForm.invalid) {
      // Mark all controls as touched to trigger validation messages
      Object.values(this.profileForm.controls).forEach(control => {
        control.markAsTouched();
      });
      return;
    }else{
      
    if(this.ismobileLogin){
      this.showSuccess=false;
  // this.updateProfileData();
      if(this.loginMobile!==this.profileForm.get('mobileNumber')?.value){
        this.isloginValueChanged=true
        this.isLoginModeOTPValidated=false
        this.profileForm.get('mobileNumber')?.setValidators([Validators.required]);
//this.updateProfileData();

//  this.resendOtp('mobile',true);

    }else {
        this.isloginValueChanged=false
        this.isLoginModeOTPValidated=true
    }  
  
     if((this.isOtherMandatoryFieldVal!== this.profileForm.get('email')?.value)){
          this.isOtherMandatoryFieldEdited = true;
          this.isOtherLoginModeOTPValidated=false
          
       
          this.profileForm.get('email')?.setValidators([Validators.required, Validators.email]);
             this.profileForm.get('mobileNumber')?.setValidators([Validators.required]);
           

        }else{
          this.isOtherMandatoryFieldEdited = false;
            this.isOtherLoginModeOTPValidated=true
        }
         if(((this.isOtherMandatoryFieldEdited && !this.isOtherLoginModeOTPValidated) && (this.isloginValueChanged && this.isLoginModeOTPValidated))|| ((this.isOtherMandatoryFieldEdited && !this.isOtherLoginModeOTPValidated) && (!this.isloginValueChanged))){
            this.showOtherOtpOption=true
         
          }else{
              this.showOtherOtpOption=false
                 if(this.isOtherLoginModeOTPValidated && this.isLoginModeOTPValidated){
              //  this.updateProfileData()
                  this.appComponent.closeSideOverlay();
                 this.appComponent.showCustomToast("Profile updated successfully", 'success');

            }
          }
      if(this.isloginValueChanged){
           this.resendOtp('mobile',true);
      }
      if(this.isOtherMandatoryFieldEdited){
        this.resendOtp('email',false);
      }
  }else
  {
     if(this.loginEmail!==this.profileForm.get('email')?.value){
     this.isloginValueChanged=true
     this.isLoginModeOTPValidated=false;
     //  this.updateProfileData();
    //  this.profileForm.get('email')?.setValidators([Validators.required]);
    console.log('Profile Form Values:', this.profileForm);

     
  }else{
    this.isloginValueChanged=false
      this.isLoginModeOTPValidated=true
  }
  
  
   if(this.isOtherMandatoryFieldVal!== this.profileForm.get('mobileNumber')?.value){
          this.isOtherMandatoryFieldEdited = true;
          this.isOtherLoginModeOTPValidated=false;
          this.profileForm.get('mobileNumber')?.setValidators([Validators.required]);
          //this.updateProfileData()
        
        }else {
          this.isOtherMandatoryFieldEdited = false;
          this.isOtherLoginModeOTPValidated=true
        }


       if(((this.isOtherMandatoryFieldEdited && !this.isOtherLoginModeOTPValidated) && (this.isloginValueChanged && this.isLoginModeOTPValidated))|| ((this.isOtherMandatoryFieldEdited && !this.isOtherLoginModeOTPValidated) && (!this.isloginValueChanged))){
            this.showOtherOtpOption=true
         
          }else{
              this.showOtherOtpOption=false
                 if(this.isOtherLoginModeOTPValidated && this.isLoginModeOTPValidated){
              //  this.updateProfileData()
                  this.appComponent.closeSideOverlay();
                 this.appComponent.showCustomToast("Profile updated successfully", 'success');

            }
          }
             if(this.isloginValueChanged){
           this.resendOtp('email',true);
      }
      if(this.isOtherMandatoryFieldEdited){
        this.resendOtp('mobile',false);
      }
        }
  if(this.isloginValueChanged || this.isOtherMandatoryFieldEdited){
    this.isOTPSubmitDisabled=false;
    this.otp = ['', '', '', ''];
    this.isOtpValid = false;
    this.startTimer();
          this.openSideOverlay(
  this.bodyTplLogin,      // body template
  this.footerTplLogin,    // footer template
  '',       // header text 
);
  }else{
    this.isLoginModeOTPValidated=true;
    this.isOtherLoginModeOTPValidated=true;
    this.updateProfileData();}
}
}


openSideOverlay(body: TemplateRef<any>, footer: TemplateRef<any>,header:String): void {
 
  this.overlayService.setOverlayTemplates({
    body,
    footer,
    header,
    panelClass: "overlay-content-width-sm"
  });
  
  this.appComponent.openSideOverlay();
}

  ngOnDestroy(): void {
    if (this.interval) {
      clearInterval(this.interval);
    }
     document.removeEventListener('click', this.handleDocumentClick.bind(this));
  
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
    onKeyUpOther(event: KeyboardEvent, index: number): void {
        
    const input = event.target as HTMLInputElement;
    const value = input.value;

    if (/^\d$/.test(value)) {
      this.otpOther[index] = value;
      if (index < this.otpOther.length - 1) {
        this.otpInputsOther.toArray()[index + 1].nativeElement.focus();
      }
    } else {
      this.otpOther[index] = '';
    }

    if (event.key === 'Backspace' && index > 0) {
      this.otpInputsOther.toArray()[index - 1].nativeElement.focus();
    }

    // Alert when removing value from input
    if (event.key === 'Backspace' && value === '') {
      this.isOtpResponseOther = false;
      const inputs = document.querySelectorAll<HTMLInputElement>('.otp-input-other');
      inputs.forEach(input => input.classList.remove('border-danger'));
    }

    const isFullyFilled = this.otpOther.every(digit => /^\d$/.test(digit));
    if(isFullyFilled){
     
      this.validateOtpOther()
    }else{
      if(this.isOtpResponseOther){
      this.isOtpValid=false;
      const inputs = document.querySelectorAll<HTMLInputElement>('.otp-input-other');
  
      inputs.forEach(input => input.classList.add('border-danger'));
    }
    
    }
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
startTimerOther(): void {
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

  onResendOtp(type:any,isloginmodechanged:any): void {
  
   this.isOtpResponse=false;
    this.isSubmitted=false;
    
   // if (!this.isResendDisabled) {
      if(type=='mobile'){
      this.resendOtp('mobile',isloginmodechanged);
     // this.validateOtp();
      // this.isOTPSubmitDisabled=false;
      // this.startTimer();
      // Add logic to resend OTP here
    }else{
      this.resendOtp('email',this.ismobileLogin?true:false);
    }
  //}
  }
  onResendOtpOther(type:any,isloginmodechanged:any): void {

   this.isOtpResponseOther=false;
    this.isSubmitted=false;
   
      if(this.ismobileLogin){
      this.resendOtp('mobile',this.profileForm.get('mobileNumber')?.value);
      // this.validateOtp();
      //this.isOTPSubmitDisabled=false;
     // this.startTimerOther();
      // Add logic to resend OTP here
    }else{
      this.resendOtp('email',this.profileForm.get('email')?.value);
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
     onInputChangeOther(event: Event, index: number): void {
    
     
    const inputElement = event.target as HTMLInputElement
    const input = inputElement.value;

    // Allow only digits
    if (!/^\d$/.test(input)) {
      inputElement.value = ''; // Clear the input if it's not a digit
      return;
    }
  
    this.otpOther[index] = input;
    if (input.length === 1 && index < this.otpOther.length - 1) {
      this.otpInputsOther.toArray()[index + 1].nativeElement.focus();
    }
    this.otpOther[index] = input;
    const isFullyFilled = this.otpOther.every(digit => /^\d$/.test(digit));
    
    if(isFullyFilled){

      this.validateOtpOther() 
    }else{
      this.isOtpValidOther=false;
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
onCheckboxChange(event:any){
  console.log(event)
  const isChecked = event.target.checked;
  console.log(isChecked);
  if(isChecked){
    
  this.isSameasMobileChecked=true
    this.profileForm.patchValue({
whatsappCode:this.profileForm.get('mobileCode')?.value,
whatsappNumber:this.profileForm.get('mobileNumber')?.value
    })
  }else{
    this.isSameasMobileChecked=false
  }
  
}
resetOtp(){
  this.isOtpResponseOther=false;
   this.isOtpResponse=false;
   this.otp = ['', '', '', ''];
   this.otpOther=['', '', '', ''];
      let inputs1= document.querySelectorAll<HTMLInputElement>('.otp-input');
           let inputs2= document.querySelectorAll<HTMLInputElement>('.otp-input-other');
    // Clear input fields
   
     inputs1 = document.querySelectorAll<HTMLInputElement>('.otp-input');
  
      inputs2 = document.querySelectorAll<HTMLInputElement>('.otp-input-other');
    
    inputs1.forEach(input => {
      input.value = '';
      input.classList.remove('border-danger');
    });
     inputs2.forEach(input => {
      input.value = '';
      input.classList.remove('border-danger');
    });
}
  resendOtp(type:any,isloginval:any) {
    // Clear OTP array
    this.otp = ['', '', '', ''];
      let inputs= document.querySelectorAll<HTMLInputElement>('.otp-input');
    // Clear input fields
    if(isloginval){
     inputs = document.querySelectorAll<HTMLInputElement>('.otp-input');
    }
    else{
      inputs = document.querySelectorAll<HTMLInputElement>('.otp-input-other');
    }
    inputs.forEach(input => {
      input.value = '';
      input.classList.remove('border-danger');
    });
 
    try {
      let payLoad: any = {};
    this.type=type;
    if(isloginval){
      if(this.type=="email"){
        payLoad.phoneNumber = "";
          payLoad.email =this.loginEmail;
      }
      else{
         payLoad.phoneNumber = this.loginMobile;
          payLoad.email = "";
      }
    }else{
      if(this.type=="email"){
        payLoad.phoneNumber = "";
          payLoad.email =this.isOtherMandatoryFieldVal? this.isOtherMandatoryFieldVal : this.profileForm.get('email')?.value;
      }
      else{
         payLoad.phoneNumber = this.isOtherMandatoryFieldVal? this.isOtherMandatoryFieldVal : this.profileForm.get('mobileNumber')?.value;
          payLoad.email = "";
      }
    }
      payLoad.loginMethod = this.type;





      const request: RequestPayLoadFormat = {

        api: 'GET_PROFILE_CHANGE_OTP',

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
           // this.userExist=response.userExists;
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
    onPasteOther(event: ClipboardEvent): void {
    event.preventDefault();
    const pastedData = event.clipboardData?.getData('text').trim() || '';
  
    if (/^\d+$/.test(pastedData) && pastedData.length === this.otp.length) {
      const digits = pastedData.split('');
      this.otp = digits; // Update OTP array
  
      this.otpInputsOther.forEach((input, index) => {
        input.nativeElement.value = digits[index] || '';
        input.nativeElement.classList.add('filled');
      });
      const isFullyFilled = this.otp.every(digit => /^\d$/.test(digit));
      
      if(isFullyFilled){
      
        this.validateOtpOther()
        
      }
    //  this.isOTPSubmitDisabled=false;
      // this.validateOtp();
    }
  }
  
  ngAfterViewInit(): void {
    this.otpContinueBtn = document.querySelector('.otp-continue-button') as HTMLButtonElement;
    this.otperrorMsg = document.querySelector('.otp-invalid-message') as HTMLElement;
    
    this.otpContinueBtn?.setAttribute("disabled", "true");
    this.otpContinueBtnOther = document.querySelector('.otp-continue-button-other') as HTMLButtonElement;
    this.otperrorMsg = document.querySelector('.otp-invalid-message') as HTMLElement;
    
    this.otpContinueBtnOther?.setAttribute("disabled", "true");
    this.otpContinueBtnOther?.setAttribute("disabled", "true");
  }
  validateOtp(){
  
   
    try {
console.log(this.otp)     

let payLoad: any = {};
      payLoad.userId = localStorage.getItem('user_id');
      payLoad.userType = localStorage.getItem('user_type');
      // payLoad.userExists = this.userExist;
    
      payLoad.otp =this.otp.join('');;
 
      
    


this.isSubmitted=true;
      const request: RequestPayLoadFormat = {

        api: 'VERIFY_PROFILE_CHANGE_OTP',

        method: 'post',

        type: 'API',

        loader: true,

        payLoad: payLoad,

        hideErrorMessage: false,
        requiresAuth:true
      };


//this.isLoginModeOTPValidated=true
      this.http.API_REQUEST(request).subscribe((response: any) => {
        
        if( response?.status==200){ 
          this.isLoginModeOTPValidated=true
          this.isOtpResponse=true
        this.isOtpValid = true;
          this.otpContinueBtn?.setAttribute("disabled", "true");
          
              if(((this.isOtherMandatoryFieldEdited && !this.isOtherLoginModeOTPValidated) && (this.isloginValueChanged && this.isLoginModeOTPValidated))|| ((this.isOtherMandatoryFieldEdited && !this.isOtherLoginModeOTPValidated) && (!this.isloginValueChanged))){
            this.showOtherOtpOption=true
              if(this.ismobileLogin){
     
 
        this.isloginValueChanged=false
        this.isLoginModeOTPValidated=true
      
     if(this.isOtherMandatoryFieldVal!== this.profileForm.get('email')?.value){
          this.isOtherMandatoryFieldEdited = true;
          this.isOtherLoginModeOTPValidated=false
          
       
          this.profileForm.get('email')?.setValidators([Validators.required, Validators.email]);
             this.profileForm.get('mobileNumber')?.setValidators([Validators.required]);
              this.resendOtp('email',false);

        }else{
          this.isOtherMandatoryFieldEdited = false;
            this.isOtherLoginModeOTPValidated=true
        }
  }else
  {

    this.isloginValueChanged=false
      this.isLoginModeOTPValidated=true
  
   if(this.isOtherMandatoryFieldVal!== this.profileForm.get('mobileNumber')?.value){
          this.isOtherMandatoryFieldEdited = true;
          this.isOtherLoginModeOTPValidated=false;
          this.profileForm.get('mobileNumber')?.setValidators([Validators.required]);
         this.updateProfileData()
          // this.resendOtp('mobile',false);
        }else {
          this.isOtherMandatoryFieldEdited = false;
          this.isOtherLoginModeOTPValidated=true
        }
}

       if(((this.isOtherMandatoryFieldEdited && !this.isOtherLoginModeOTPValidated) && (this.isloginValueChanged && this.isLoginModeOTPValidated))|| ((this.isOtherMandatoryFieldEdited && !this.isOtherLoginModeOTPValidated) && (!this.isloginValueChanged))){
            this.showOtherOtpOption=true
         
          }else{
              this.showOtherOtpOption=false
                 if(this.isOtherLoginModeOTPValidated && this.isLoginModeOTPValidated){
                this.updateProfileData()
                  this.appComponent.closeSideOverlay();
                 this.appComponent.showCustomToast("Profile updated successfully", 'success');

            }
          }
         
          }else{
              this.showOtherOtpOption=false
                 if(this.isOtherLoginModeOTPValidated && this.isLoginModeOTPValidated){
              // this.updateProfileData()
                  this.appComponent.closeSideOverlay();
                 this.appComponent.showCustomToast("Profile updated successfully", 'success');

            }
          }
        }
         else if(response?.status==203){
          
          this.isLoginModeOTPValidated=false
          this.showOtherOtpOption=false
            this.isOtpResponse=true;
      this.isOtpValid = false; 
      const inputs = document.querySelectorAll<HTMLInputElement>('.otp-input');
  
      inputs.forEach(input => input.classList.add('border-danger')); 
  
         }
       
      })
     
    } catch(error) {  
    this.isOtpResponse=true;
      this.isOtpValid = false; 
      const inputs = document.querySelectorAll<HTMLInputElement>('.otp-input');
  
      inputs.forEach(input => input.classList.add('border-danger')); }
  
  }
    validateOtpOther(){
  
   
    try {
console.log(this.otp)     

let payLoad: any = {};
      payLoad.userId = localStorage.getItem('user_id');
      payLoad.userType = localStorage.getItem('user_type');
      // payLoad.userExists = this.userExist;
    
      payLoad.otp =this.otpOther.join('');;
 
      
    


this.isSubmitted=true;
      const request: RequestPayLoadFormat = {

        api: 'VERIFY_PROFILE_CHANGE_OTP',

        method: 'post',

        type: 'API',

        loader: true,

        payLoad: payLoad,

        hideErrorMessage: false,
        requiresAuth:true
      };

this.isOtherLoginModeOTPValidated=true
   
       

       this.http.API_REQUEST(request).subscribe((response: any) => {
        
        if( response?.status==200){ 
          this.isOtherLoginModeOTPValidated=true
          this.isOtpResponseOther=true
        this.isOtpValidOther = true;
         // this.otpContinueBtn?.setAttribute("disabled", "true");
             if(((this.isOtherMandatoryFieldEdited && !this.isOtherLoginModeOTPValidated) && (this.isloginValueChanged && this.isLoginModeOTPValidated))|| ((this.isOtherMandatoryFieldEdited && !this.isOtherLoginModeOTPValidated) && (!this.isloginValueChanged))){
            this.showOtherOtpOption=true
         
          }else{
              this.showOtherOtpOption=false
                 if(this.isOtherLoginModeOTPValidated && this.isLoginModeOTPValidated){
                this.updateProfileData();
                  this.appComponent.closeSideOverlay();
                 this.appComponent.showCustomToast("Profile updated successfully", 'success');

            }
          }
        }
         else if(response?.status==203){
           this.isOtherLoginModeOTPValidated=false
            this.isOtpResponseOther=true;
      this.isOtpValidOther = false; 
      const inputs = document.querySelectorAll<HTMLInputElement>('.otp-input-other');
  
      inputs.forEach(input => input.classList.add('border-danger')); 
  
         }
       
      })
     
     
      
    } catch(error) {  
    this.isOtpResponse=true;
      this.isOtpValid = false; 
      const inputs = document.querySelectorAll<HTMLInputElement>('.otp-input-other');
  
      inputs.forEach(input => input.classList.add('border-danger')); }
  
  }
  onContinueClick() {
    if (this.isOtpValid) {
       this.appComponent.closeSideOverlay();
this.updateProfileData();
    } else {
      this.isOtpResponse = true;
      const inputs = document.querySelectorAll<HTMLInputElement>('.otp-input');
      inputs.forEach(input => input.classList.add('border-danger'));
    }}
}