import { Component, AfterViewInit, ElementRef, ViewChildren, QueryList, ChangeDetectorRef, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import Swiper from 'swiper';
// For Swiper v8+, Navigation and Pagination may be available as properties on Swiper
// @ts-ignore
Swiper.use([Swiper.Navigation, Swiper.Pagination]);
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';
import { Router } from '@angular/router';
import { AppComponent } from '../../../../app/app.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { FooterComponent } from '../../../components/footer/footer.component';
import { Config } from '../../admin/config/config';
import { ToasterService } from '../../../components/toaster/toaster.service';
interface Project {
  projectName: string;
  projInfo: {budget:string,
          contactPermission:any,countryCode:string,privacyPolicyAgreement:any,
        projectType:string,whatsAppNumber:string,zipCode:string};
}
interface ProjectType {
  label: string;
  value: string;
}
@Component({
  selector: 'app-my-fav',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, NgSelectModule,FooterComponent],
  templateUrl: './my-fav.component.html',
  styleUrl: './my-fav.component.scss'
})
export class MyFavComponent implements AfterViewInit {
  @ViewChildren('swiperRef') swiperElements!: QueryList<ElementRef>;
  swiperInstances: Swiper[] = [];
  favProjList: any[]=[];
   projTypeList: ProjectType[] = [];
  mobileNumber:any;
  selectedProjectId: string | null = null;
  selectedCardId: string | null = null;
  selectedCard: any = null;
  selectedCardIds:any[]=[];
  selectedStakeholder:any;
  isMultiSelect=false;
  selectedCards: any[] = []; // Array to store multiple selected cards
  showAddFavSuccess=false;
  isCreateLinkSelected = false; // Track create link button state
  projectNames: string[] = ['Project A', 'Project B', 'Project C', 'Project D']; // Sample project names for dropdown
    phMaxval=0;
    connectForm: FormGroup;
    countryCode:any;
  @ViewChild('countryCodeelt') countryCodeElt!: ElementRef;
  countryValidation1:any[] = [
    { '+91': { minLength: 10, maxLength: 10, errorMessage: 'Please enter a valid 10-digit mobile number for India' }},
    // {'+971': { minLength: 12, maxLength: 12, errorMessage: 'Please enter a valid mobile number for UAE (9-12 digits)'} },
    ]
  dropdownVisible=false;
  connProjList=[]
  budgetList=  [ {label: 'Up to 25 Lacs', value: 'Up to 25 Lacs'},
                    {label: '25 to 50 Lacs', value: '25 to 50 Lacs'},
                    {label: '50 to 75 Lacs', value: '50 to 75 Lacs'},
                    {label: '75 to 100 Lacs', value: '75 to 100 Lacs'},
                    {label: '100+ Lacs', value: '100+ Lacs'}]
 selectedCountryCodeVal:any=''
  // Form validation properties
  formData:any = {};
  addFavProjectName:any=''
  isFormValid = false;
  errorMessage: string = '';
  removeFavId=''
  projectList:Project[]=[]
  showSuccess=false
  constructor(
    private router: Router,
    private http: CommonServiceLayerService,
    private cdr: ChangeDetectorRef,
    private overlayService: CommonServiceLayerService,
    private appComponent: AppComponent,
    private fb: FormBuilder,
    private commonService: CommonServiceLayerService,
    private toasterService: ToasterService // <-- Add this line, replace 'any' with the actual ToasterService type if available
  ) {
   this.connectForm = this.fb.group({
  projectName: ['', Validators.required],
  zipCode: [{value: '', disabled: !this.isCreateLinkSelected}, [Validators.required, Validators.pattern('^\\d{6}$')]],
  projectType: [{value: '', disabled: !this.isCreateLinkSelected}, Validators.required],
  budget: [{value: '', disabled: !this.isCreateLinkSelected}, Validators.required],
  countryCode: [{value: '+91', disabled: !this.isCreateLinkSelected}, Validators.required],
  whatsappNumber: [{value: '', disabled: !this.isCreateLinkSelected}, [Validators.required, Validators.pattern('^\\d{10}$')]],
  permission: [false, Validators.requiredTrue],
  privacyPolicy: [false, Validators.requiredTrue],
});
  }

  ngOnInit(): void {
    
    this.getfavProjects()
    this.getValidationData("+91")
    this.getConnProjects()
    this.getProjectType();
  }
  getValidationData(key: string,type?:any): any {
  
  

    this.selectedCountryCodeVal=key;
    if(type=="click"){
      this.mobileNumber=""
      this.formData.whatsappNumber = '';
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
  }
  onProjectSelect(selectedProjectName: any) {
  const projInfo:any = this.projectList.find(p => p.projectName === selectedProjectName.projectName);
 
  if (projInfo) {
    this.connectForm.patchValue({
      projectName: projInfo.projectName,
      zipCode: projInfo.projInfo.zipCode,
      projectType: projInfo.projInfo.projectType,
      budget: projInfo.projInfo.budget,
      whatsappNumber: projInfo.projInfo.whatsAppNumber,
      countryCode: projInfo.projInfo.countryCode
    });
  }
}
  // Form validation method
  validateForm() {
    const projectNameValid = this.formData.projectName.trim() !== '';
    const zipCodeValid = this.formData.zipCode.length === 6;
    const budgetValid = this.formData.budget.trim() !== '';
    const countryCodeValid = Boolean(this.selectedCountryCodeVal && this.selectedCountryCodeVal.trim() !== '');

    // WhatsApp validation based on country code
    let whatsappValid = false;
    const countryValidation = this.countryValidation1.find(obj => obj[this.selectedCountryCodeVal]);
    if (countryValidation) {
      const { minLength, maxLength } = countryValidation[this.selectedCountryCodeVal];
      const whatsappStr = this.formData.whatsappNumber;
      whatsappValid = whatsappStr.length >= minLength && whatsappStr.length <= maxLength;
    }

    const permissionValid = this.formData.permission === true;
    const privacyValid = this.formData.privacyPolicy === true;

    this.isFormValid = projectNameValid && zipCodeValid && budgetValid && countryCodeValid && whatsappValid && permissionValid && privacyValid;
  }

  // Method to handle form field changes
  onFormFieldChange() {
    this.validateForm();
    console.log('Current formData:', this.formData);
  }

  toggleDropdown(event:any): void {
 
    // this.dropdownRef.nativeElement.classList.toggle('show');
 
    event?.stopPropagation();
     this.dropdownVisible = !this.dropdownVisible;
   }
  toggleProjectSelection(projectId: string) {
    if (this.selectedProjectId === projectId) {
      this.selectedProjectId = null;
    } else {
      this.selectedProjectId = projectId;
    }
  }


  ngAfterViewInit() {
    this.cdr.detectChanges();
    this.initSwipers();
  }

  private lastSwiperCount = 0;

  ngAfterViewChecked() {
    const currentCount = this.swiperElements.length;
    if (currentCount !== this.lastSwiperCount) {
      this.lastSwiperCount = currentCount;
      this.initSwipers();
    }
  }

  initSwipers(retryCount = 0) {
    // Destroy any previous instances
    this.swiperInstances.forEach(instance => instance.destroy(true, true));
    this.swiperInstances = [];

    setTimeout(() => {
      let allReady = true;
      this.swiperElements.forEach((swiperRef: ElementRef) => {
        const el = swiperRef.nativeElement as HTMLElement;
        const paginationEl = el.querySelector('.swiper-pagination');
        const nextEl = el.querySelector('.swiper-button-next');
        const prevEl = el.querySelector('.swiper-button-prev');
        const slideCount = el.querySelectorAll('.swiper-slide').length;

        if (!nextEl || !prevEl || !paginationEl) {
          allReady = false;
        }
      });
      if (!allReady && retryCount < 5) {
        // Try again after a short delay
        this.initSwipers(retryCount + 1);
        return;
      }
      this.swiperElements.forEach((swiperRef: ElementRef) => {
        const el = swiperRef.nativeElement as HTMLElement;
        const paginationEl = el.querySelector('.swiper-pagination');
        const nextEl = el.querySelector('.swiper-button-next');
        const prevEl = el.querySelector('.swiper-button-prev');
        const slideCount = el.querySelectorAll('.swiper-slide').length;

        const instance = new Swiper(el, {
          slidesPerView: 1,
          spaceBetween: 10,
          loop: slideCount > 1,
          navigation: {
            nextEl: nextEl as HTMLElement,
            prevEl: prevEl as HTMLElement
          },
          pagination: {
            el: paginationEl as HTMLElement,
            clickable: true
          }
        });
        this.swiperInstances.push(instance);
      });
    }, 100);
  }
  openCreateProject(body: TemplateRef<any>, footer: TemplateRef<any>,header:string){
    this.showSuccess=false;
    this.showAddFavSuccess=false;
    
    if(this.selectedCardIds.length>3){
         this.appComponent.showCustomToast('You can select up to 3 cards only.', 'danger');
         return;
    }
     this.getConnProjects()
    this.overlayService.setOverlayTemplates({
      body,
      footer,
      header,
      panelClass: "overlay-content-width-lg"
    });

    // Let app.component handle actually displaying the overlay
    document.body.style.overflow = 'hidden';
    
    // Use the injected appComponent to open the side overlay
     this.getConnProjects()
    this.appComponent.openSideOverlay();
  }
  getProjectType() {
    try {
      let payLoad: any = {};
      const request: RequestPayLoadFormat = {
        api: 'GET_PROJECT_TYPE',
        method: 'post',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false
      };
  
      this.http.API_REQUEST(request).subscribe((response: any) => {
        if (response) {
          let listData: ProjectType[] = [];
          response.forEach((data: any) => {
            listData.push({ 
              label: data.projectType, 
              value: data.projectType 
            });
          });
          
          this.projTypeList = listData;
           this.formData = {
    projectName: '',
    zipCode: '',
    projectType: this.projTypeList[0].label, // Default to first project type option
    budget: this.budgetList[0].label, // Default to first budget option
    countryCode: '+91',
    whatsappNumber: '',
    permission: false,
    privacyPolicy: false
  };
        }
      });
    } catch (error) { console.error(error) }
  }
  gotoMyConnect(){
    this.appComponent.closeSideOverlay();
    this.router.navigate(['/home/my-connections']);
  }
  closeOverLay()
  {
    this.showAddFavSuccess=false;
    this.appComponent.closeSideOverlay();
  }

  onAddConnectionClick(body: TemplateRef<any>, footer: TemplateRef<any>, header: string, index: any, stakeHolderId: any, isCardFav: any) {
 this.selectedCardIds = [];
 this.resetForm();
 this.showSuccess=false
 if (this.isMultiSelect) {
  this.selectedCards.forEach((item) =>  {

    this.selectedCardIds.push(item.id)
  })
}else{
this.selectedStakeholder
    this.selectedCardIds.push(stakeHolderId);
  }
    if(this.selectedCardIds.length>3){
       this.appComponent.showCustomToast('You can select up to 3 cards only.', 'danger');
       return;
    }else{
    this.overlayService.setOverlayTemplates({
      body,
      footer,
      header,
      panelClass: "overlay-content-width-lg"
    });


// if(this.isMultiSelect){
//   this.selectedCards.forEach((item)=>{

//     this.selectedCardIds.push(item.id)
//   })
// }else{
// this.selectedStakeholder
//     this.selectedCardIds.push(stakeHolderId);
//   }
    // Let app.component handle actually displaying the overlay
    document.body.style.overflow = 'hidden';
    
    // Use the injected appComponent to open the side overlay
     this.getConnProjects()
    this.appComponent.openSideOverlay();
}
  }
  get countryValidationKeys(): string[] {
    return this.countryValidation1.flatMap(obj => Object.keys(obj));
  }
  removeFavourites(stakeholderId:any) {
    console.log("HIIIIIIIIIII")
    
    if(this.removeFavId){
    stakeholderId=this.removeFavId
    }
    try {
  
      let payLoad: any = {};
  
  
  
       const request: RequestPayLoadFormat = {
        loadURL: Config.BASE_POINT_API + 'User/Favourites/Remove/' + stakeholderId,
  
        method: 'delete',
        //  paramVal:country.id,
        type: 'API',
  
        loader: true,
  
        payLoad: payLoad,
  
        hideErrorMessage: false,
        api: ''
      };
  
  
  console.log(request)
  
      this.http.API_REQUEST(request).subscribe((response: any) => {
  let area=[]
  
        if (response) {
          console.log(response)
         
          if (this.favProjList && Array.isArray(this.favProjList)) {
            // Remove the item from favProjList
            const index = this.favProjList.findIndex((item: any) => item.id == stakeholderId);
            if (index !== -1) {
              this.favProjList.splice(index, 1);
              this.closeModal();
            }
          }
        }
      })
    } catch (error) { console.error(error) }
  }
  closeModal() {
   
    this.appComponent.closeModal();
  }
  AddToFav(stakeHolderId:any) {
    try {
     // console.log('AddToFav called with:', { stakeHolderId, id, iscardFav, addFavProjectName: this.addFavProjectName });
      let payLoad: any = {
        id:'',
        projectName:'' ,
             stakeHolderId: stakeHolderId,
        stakeHolderIds: [stakeHolderId]
      };

      const request: RequestPayLoadFormat = {
        api: 'ADD_TO_FAVORITES',
        method: 'post',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false,
       requiresAuth: localStorage.getItem("isLoggedin")=="true",
        options: { responseType: 'text' } // Expect plain text response
      };

      this.http.API_REQUEST(request).subscribe((response: any) => {
        console.log('AddToFav API response:', response); // <-- Log the response here
        if (response) {
          // Handle plain text response
          this.showAddFavSuccess = true;
           // Optionally show the message
           this.favProjList.forEach((group: any) => {
  const key = Object.keys(group)[0];
  const arr = group[key];
  if (Array.isArray(arr)) {
    const obj = arr.find((item: any) => item.id == stakeHolderId);
    if (obj) {
      obj.isFavourite = true;
      this.appComponent.showCustomToast('Service Provider saved successfully! You can view it anytime in the My Favourites.','success');
    }
  }
});
          // this.getCategoryDetails()
          
          // Show green, centered, fixed-bottom toaster
        return;
        }
       
      }, (error) => {
        console.error('AddToFav API error:', error);
      });
    } catch (error) { console.error(error) }
   
  }
  getConnProjects() {
    
    try {
      let payLoad: any = {};
      
      const request: RequestPayLoadFormat = {
        api: 'GET_CONNECTIONS',
        method: 'get',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false,
        requiresAuth: localStorage.getItem("isLoggedin")=="true" // Set to true if authentication is required
      };
      this.projectList=[]
      console.log('Request before API_REQUEST:', request);
      this.http.API_REQUEST(request).subscribe((response: any) => {
       if(response){
        let dataList:any[]=[]
    
        console.log(response)
        response.forEach((item:any)=>{
          

         dataList.push({projectName:item.projectName,projInfo:{budget:item.budget,
          contactPermission:item.contactPermission,countryCode:item.countryCode,privacyPolicyAgreement:item.privacyPolicyAgreement,
        projectType:item.projectType,whatsAppNumber:item.whatsAppNumber,zipCode:item.zipCode}})
        })
     this.projectList=dataList
      }})
    } catch (error) { console.error(error) }
  }
  opendeleteFavModal(body: TemplateRef<any>, footer: TemplateRef<any>,header:String,id:any) {

    this.removeFavId=id;
      this.commonService.setOverlayTemplates({
        body,
        footer,
        header
      });
      this.appComponent.openModal(this.appComponent.shareModal);
    }
addconnection(){
  
  let isprojectadded = false;
  let addedProjList: string[] = [];
  
  if(this.selectedCardIds.length>3){
    this.appComponent.showCustomToast('You can select up to 3 cards only.', 'danger');
    return;
  }else{
this.favProjList.forEach((item:any)=>{
  this.selectedCardIds.forEach((card:any)=>{
    if(item.id==card){
      if(item.projectNames.includes(this.connectForm.get('projectName')?.value)){
isprojectadded=true
addedProjList.push(item.cardTitle)
      }
    
    }})})
if(!isprojectadded)
{
  try {
    let payLoad: any = {
      projectName: this.connectForm.get('projectName')?.value,
      zipCode: this.connectForm.get('zipCode')?.value,
      projectType: this.connectForm.get('projectType')?.value,
      budget: this.connectForm.get('budget')?.value,
      countrycode:this.connectForm.get('countryCode')?.value ,
      whatsappNumber: this.connectForm.get('whatsappNumber')?.value,
      contactPermission: this.connectForm.get('permission')?.value,
      privacyPolicyAgreement: this.connectForm.get('privacyPolicy')?.value,
      isFavourite: true,
      stakeholderList: this.selectedCardIds
    };
    
    
    console.log(payLoad)
    const request: RequestPayLoadFormat = {
      api: 'ADD_CONNECT',
      method: 'post',
      type: 'API',
      loader: true,
      payLoad: payLoad,
      hideErrorMessage: false,
      requiresAuth: localStorage.getItem("isLoggedin")=="true" // Set to true if authentication is required
    };
    console.log('Request before API_REQUEST:', request);
    try {
      this.http.API_REQUEST(request).subscribe(
     
        (response: any) => {
             
          this.getfavProjects();
          
          if (response.statusCode === 205) {
            // Handle string response (success message or error)

             this.appComponent.showCustomToast(response.message, 'danger');
            return;
          }else if (response.statusCode === 203) {}
          this.showSuccess=true;
          if (response && typeof response === 'object' && response.status && response.status >= 400) {
            // Handle error object returned from API_REQUEST (e.g., 400)
            this.appComponent.showCustomToast(response.message || 'An error occurred.', 'danger');
            return;
          }
          if (response) {
            this.appComponent.showCustomToast('Connection added successfully', 'success');
            let dataList: any[] = [];
            console.log(response);
            this.showSuccess = true;
            // If you expect an array/object, handle here
            // response.forEach((item: any) => {
            //   if (dataList.length < 4) {
            //     dataList.push({ id: item.id, name: item.projectName, stakeHolderIds: item.stakeHolderIds[0] })
            //   }
            // })
          }
        },
        (error: any) => {
          
          // Handle 401 Unauthorized error (custom error thrown from API_REQUEST)
          if (error && error.status === 401) {
            this.appComponent.showCustomToast('Session expired. Please sign in again.', 'danger');
            // Call logout from the service
            if (this.http && typeof this.http.logout === 'function') {
              this.http.logout();
            } else if ((this as any).logout) {
              (this as any).logout();
            }
            return;
          }
          // Catch and handle UnsubscriptionError or any other error
          console.error('API_REQUEST subscription error:', error);
          if (error && error.name === 'UnsubscriptionError') {
            this.appComponent.showCustomToast('A subscription error occurred. Please try again.', 'danger');
          } else if (error && error.message) {
            this.appComponent.showCustomToast(error.message, 'danger');
          } else {
            this.appComponent.showCustomToast('An unexpected error occurred. Please try again.', 'danger');
          }
        }
      );
    } catch (error) {
      // Catch synchronous errors
      console.error('addconnection() outer error:', error);
      this.appComponent.showCustomToast('An unexpected error occurred. Please try again.', 'danger');
    }
  } catch (error) { console.error(error) }
}else{
   this.appComponent.showCustomToast(addedProjList.join(', ') + ' already added to ' + this.connectForm.get('projectName')?.value, 'danger');

  // this.appComponent.closeModal();
}
  }
    
}
  gotoMyConnections() {
    this.appComponent.closeSideOverlay();
    this.router.navigate(['/home/my-connections']);
  }
    gotToPortfolio(categoryid:any){
  
    this.router.navigate(['/home/portfolio'], { 
      queryParams: { 
        id: categoryid,
        page:3
      }
    });
  }
  getfavProjects() {
    
    try {
      let payLoad: any = {};
      
      const request: RequestPayLoadFormat = {
        api: 'GET_FAV_FAV',
        method: 'get',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false,
        requiresAuth: localStorage.getItem("isLoggedin")=="true" // Set to true if authentication is required
      };
   
      console.log('Request before API_REQUEST:', request);
      this.http.API_REQUEST(request).subscribe((response: any) => {
       if(response){
        let dataList:any[]=[]
     
        response.stakeHolderCards.forEach((item:any)=>{
             console.log(item)
        })
        this.favProjList=response.stakeHolderCards
        console.log(this.favProjList)
       
       }
      })
    } catch (error) { console.error(error) }
  }
onMutiselect(event: any) {
  this.selectedCardIds=[]
  this.isMultiSelect = !this.isMultiSelect;
  if (!this.isMultiSelect) {
    // Clear all selections when exiting multi-select mode
    this.selectedCards = [];
    this.selectedCardId = null;
    this.selectedCard = null;
    this.selectedStakeholder = null;
  }
  console.log('Multi-select event:', event);
  // Handle multi-select logic here
}
onCardCheckboxChange(card: any, checked: boolean, project: any) {
  console.log('Checkbox changed:', { card, checked, project });

  if (this.isMultiSelect) {
    if (checked) {
      // Only allow up to 3 selections
      if (this.selectedCards.length < 3) {
        if (!this.selectedCards.find(selectedCard => selectedCard.id === card.id)) {
          this.selectedCards.push(card);
        }
      } else {
          if (!this.selectedCards.find(selectedCard => selectedCard.id === card.id)) {
          this.selectedCards.push(card);
        }
        // If already selected, uncheck it
        setTimeout(() => {
          const checkbox = document.querySelector(`input[type='checkbox'][name='select-checkbox'][value='${card.id}']`) as HTMLInputElement;
          if (checkbox) checkbox.checked = false;
        });
        this.appComponent.showCustomToast('You can select up to 3 cards only.', 'danger');
        // Remove the card if it was just checked
       // this.selectedCards = this.selectedCards.filter(selectedCard => selectedCard.id !== card.id);
      }
    } else {
      this.selectedCards = this.selectedCards.filter(selectedCard => selectedCard.id !== card.id);
    }
  }
}

  isCardSelected(cardId: string): boolean {
    // Check if a card is selected in multi-select mode
    return this.selectedCards.some(selectedCard => selectedCard.id === cardId);
  }

  get selectedCardsCount(): number {
    return this.selectedCards.length;
  }

  allowOnlyNumbers(event: KeyboardEvent): boolean {
    const charCode = event.which ? event.which : event.keyCode;
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
      return false;
    }
    return true;
  }

  setPincode(val: string) {
    this.formData.zipCode = val.replace(/\D/g, ''); // Only digits
    this.onFormFieldChange();
  }

  setWhatsapp(val: string) {
    this.formData.whatsappNumber = val.replace(/\D/g, ''); // Only digits
    this.onFormFieldChange();
  }

  setBudget(val: string) {
    this.formData.budget = val;
    this.onFormFieldChange();
  }
resetForm(){
  this.connectForm.reset();
  this.formData = {
    projectName:this.projectNames[0], // Default to first project name
    whatsappNumber: '',
    projectType: this.projTypeList[0].value,
    budget: this.budgetList[0].value,
    countryCode: '+91',
    zipCode: '+91'
  };
}
  onCreateLinkClick() {
    
         this.connectForm.get('projectName')?.setValue('');
      this.connectForm.get('whatsappNumber')?.setValue('');
      
      // Reset dropdowns to first values
      this.connectForm.get('projectType')?.setValue(this.projTypeList[0].value);
      this.connectForm.get('budget')?.setValue(this.budgetList[0].value);
      this.connectForm.get('countryCode')?.setValue('+91');
      
      // Update formData for consistency
      this.formData.projectName = '';
      this.formData.whatsappNumber = '';
      this.formData.projectType = this.projTypeList[0].value;
      this.formData.budget = this.budgetList[0].value;
      this.formData.countryCode = '+91';
    this.isCreateLinkSelected = !this.isCreateLinkSelected;
    console.log('Create Link clicked, state:', this.isCreateLinkSelected);
    
    // Clear checkboxes regardless of state change
    this.connectForm.get('permission')?.setValue(false);
    this.connectForm.get('privacyPolicy')?.setValue(false);
    this.formData.permission = false;
    this.formData.privacyPolicy = false;
    
    // Enable/disable form controls based on state
    if (this.isCreateLinkSelected) {
      // Enable all form controls except checkboxes
      this.connectForm.get('zipCode')?.enable();
      this.connectForm.get('projectType')?.enable();
      this.connectForm.get('budget')?.enable();
      this.connectForm.get('whatsappNumber')?.enable();
      this.connectForm.get('countryCode')?.enable();
      
      // Clear project name and WhatsApp number
      this.connectForm.get('projectName')?.setValue('');
      this.connectForm.get('whatsappNumber')?.setValue('');
      
      // Reset dropdowns to first values
      this.connectForm.get('projectType')?.setValue(this.projTypeList[0].label);
      this.connectForm.get('budget')?.setValue(this.budgetList[0].label);
      this.connectForm.get('countryCode')?.setValue('+91');
      
      // Update formData for consistency
      this.formData.projectName = '';
      this.formData.whatsappNumber = '';
      this.formData.projectType = 'residential';
      this.formData.budget = 'Up to 25 Lacs';
      this.formData.countryCode = '+91';
      
    } else {
      // Disable form controls except project name and checkboxes
      this.connectForm.get('zipCode')?.disable();
      this.connectForm.get('projectType')?.disable();
      this.connectForm.get('budget')?.disable();
      this.connectForm.get('whatsappNumber')?.disable();
      this.connectForm.get('countryCode')?.disable();
      
      // Clear project name to show placeholder in dropdown
      this.connectForm.get('projectName')?.setValue('');
      this.formData.projectName = '';
    }
  }

  onSaveClick() {
    
    console.log('Form submitted:', this.connectForm.value);
    if(!this.connectForm.invalid)
    {
    this.addconnection()
    }
  }
  clearProjectNameError() {
    this.errorMessage = '';
  }
}
