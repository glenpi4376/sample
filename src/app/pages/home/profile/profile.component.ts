import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { IwFileUploadComponent } from '../../../components/iw-file-upload/iw-file-upload.component';

import { NgSelectModule } from '@ng-select/ng-select';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FooterComponent } from '../../../components/footer/footer.component';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';


@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, IwFileUploadComponent,FormsModule, ReactiveFormsModule,NgSelectModule,  NgbModule,FooterComponent],
   
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  ismobileLogin: boolean = false;
  isloginValueChanged: boolean = false;
  loginEmail:any=''
  loginMobile:any=''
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

  mobileDropdownId = 'mobile-dropdown';
  whatsappDropdownId = 'whatsapp-dropdown';

  // Remove unused profileEditForm, use only profileForm

  get countryValidationKeys(): string[] {
    return this.countryValidation1.flatMap(obj => Object.keys(obj));
  }
  constructor(
    private http: CommonServiceLayerService,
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
  
    
    this.getProfileData();
    document.addEventListener('click', this.handleDocumentClick.bind(this));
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
          
          // Bind values
          
          if (response.email) {
            this.ismobileLogin=false;

          this.loginEmail=response.email;
            this.profileForm.get('email')?.setValue(response.email);
            this.profileForm.get('email')?.setValidators([
              Validators.required,
              Validators.email,
              Validators.pattern('[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')
            ]);
            this.profileForm.get('email')?.updateValueAndValidity();
          }
          if (response.phoneNumber) {
            this.ismobileLogin=true;
            this.loginMobile=response.phoneNumber;
            this.profileForm.get('mobileNumber')?.setValue(response.phoneNumber);
            // Always apply correct validators for mobile number
            const code = this.profileForm.get('mobileCode')?.value;
            this.setMobileNumberValidators(code);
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

  ngOnDestroy() {
    document.removeEventListener('click', this.handleDocumentClick.bind(this));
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
      } else {
        control?.disable();
      }
    });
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
    console.log(this.profileForm)
    if (this.profileForm.invalid) {
      // Mark all controls as touched to trigger validation messages
      Object.values(this.profileForm.controls).forEach(control => {
        control.markAsTouched();
      });
      return;
    }else{
      debugger;
    if(this.ismobileLogin){
      if(this.loginMobile!==this.profileForm.get('mobileNumber')?.value){
        this.isloginValueChanged=true
        this.profileForm.get('mobileNumber')?.setValidators([Validators.required]);
    }else{
 this.isloginValueChanged=false
this.onUpdateProfile();
    }
  }else if((!this.ismobileLogin)){
    if(this.loginEmail!==this.profileForm.get('email')?.value){
     this.isloginValueChanged=true
    console.log('Profile Form Values:', this.profileForm);
  }else{
    this.isloginValueChanged=false
this.onUpdateProfile();
  }
}
}
}
 onUpdateProfile() {
  debugger;
    try {
      let payLoad: any = {};
      
 payLoad={ id: localStorage.getItem('user_id'),
  userName: this.profileForm.get('fullName')?.value,
  phoneCountryCode: this.profileForm.get('mobileCode')?.value,
  phoneNumber: this.profileForm.get('mobileNumber')?.value,
  whatsAppCountryCode: this.profileForm.get('whatsappCode')?.value,
  whatsAppNumber: this.profileForm.get('whatsappNumber')?.value,
  email: this.profileForm.get('email')?.value,
 }

      const request: RequestPayLoadFormat = {
        api: 'UPDATE_PROFILE',
        method: 'post',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false,
        requiresAuth: localStorage.getItem("isLoggedin")=="true" // Set to true if authentication is required
      };

      this.http.API_REQUEST(request).subscribe((response: any) => {
        if (response) {
       
          
        
        } 
      })
    } catch (error) { console.error(error) }
  }
verifyLoginDetails() {
  if (this.isloginValueChanged) {
    // Logic to verify login details
  }
}
updateProfile() {
  if (this.profileForm.valid) {
    // Logic to update the profile
  } 
}
}