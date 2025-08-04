import { Component, OnInit, AfterViewInit, ViewChildren, ElementRef, QueryList, ViewChild, TemplateRef, Injector, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import Swiper from 'swiper';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Navigation, Pagination, EffectFade } from 'swiper/modules'
import { AppComponent } from '../../../app.component';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonServiceLayerService } from '../../../../services/common-service-layer.service';
import { Config } from '../../../../../src/app/pages/admin/config/config';
import { NgbModule, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { NgbPopover } from '@ng-bootstrap/ng-bootstrap';
import { environment } from '../../../../environments/environment';
import { LoaderServiceService } from '../../../components/loader/loader-service.service';
import { SharedStateService } from '../../../services/shared-state.service';
import { FooterComponent } from '../../../components/footer/footer.component';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
interface Project {
  projectName: string;
  projInfo: {budget:string,
          contactPermission:any,countryCode:string,privacyPolicyAgreement:any,
        projectType:string,whatsAppNumber:string,zipCode:string};
}
export class RequestPayLoadFormat {
  api!: string;
  payLoad?: object;
  method!: 'post' | 'get' | 'postFile'|'delete';
  loader?:boolean;
  type!: 'API' | 'JSON';
  
  paramVal?:string;
  hideErrorMessage?:boolean;
  options?:object;
  params?:object;
  formData?:any;
  loadURL?:any;
  requiresAuth: boolean = true; // Default to true, can be overridden
}
export class data{
bannerImage1!: string;
bannerImage2!: string;
showreellink!: any;
cardTitle!: string;
tagLine!: string;
isFavourite:any;
taglineDescription!: string;
avgresponsetime!: string;
starRating!: number;
stakeHolderTypeId!:string;
  showSuccess=false
id:any;
rating5!:any;
rating4!:any;
rating3!:any;
rating2!:any;
rating1!:any;
isCreateLinkSelected = false;
  featuredProjects!: any[];
  whyChooseUs!: any[];
  reviews!: any[];
processandapproach!: any[];
servicesOffered!: any[];
  avgResponseTime!: number;
  projects!: any[];
  starRatingPercentage!: string;
 
}
interface ProjectType {
  label: string;
  value: string;
}
@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule,NgSelectModule,  NgbModule,FooterComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss']
})
export class PortfolioComponent implements OnInit, AfterViewInit {
  @ViewChildren('outerSwiper') outerSwipers!: QueryList<ElementRef>;
  @ViewChildren('innerSwiper') innerSwipers!: QueryList<ElementRef>;
  @ViewChildren('reviewSwiper') reviewSwipers!: QueryList<ElementRef>;
  @ViewChild('portfolioShareModal') portfolioShareModal!: TemplateRef<any>;
categoryid:any;
rawUrl:any;
showAddFavSuccess:any=false;
selectedProjectIds:any[]=[];
prevPageno=1
baseurl:any;
  budgetList=  [ {label: 'Up to 25 Lacs', value: 'Up to 25 Lacs'},
                    {label: '25 to 50 Lacs', value: '25 to 50 Lacs'},
                    {label: '50 to 75 Lacs', value: '50 to 75 Lacs'},
                    {label: '75 to 100 Lacs', value: '75 to 100 Lacs'},
                    {label: '100+ Lacs', value: '100+ Lacs'}]
stakeholderId:any;
stakeholderName:any;
  showreelSafeUrl!: SafeResourceUrl;
   projTypeList: ProjectType[] = [];
  outerSwiperInstance: Swiper | null = null;
  protfolioData: data = new data();
  innerSwiperInstances: Swiper[] = [];
  reviewSwiperInstances: Swiper[] = [];
  addConnProjectName:any=''
  isFormValid = false;
  errorMessage: string = '';
  bannerImage1:any=""
  bannerImage2:any=""
  redditUrl:any;
  facebookUrl:any;
  twitterUrl:any;
  instagramUrl:any;
  emailUrl:any;
  whatsappUrl:any;
  title = 'Check this out!';
readMoreReview:any=''
readMoreTitle:any;
readMoreRating:any; 
showreellink:any;
isLoggedIn=false;
isCreateLinkSelected = false;
currentUrl:any;
cardTitle:any = '';
connProjList: any[]=[];
tagLine:any = '';
phMaxval=0;
countryCode:any;
@ViewChild('countryCodeelt') countryCodeElt!: ElementRef;
connectionList=[]
countryValidation1:any[] = [
{ '+91': { minLength: 10, maxLength: 10, errorMessage: 'Please enter a valid 10-digit mobile number for India' }},
// {'+971': { minLength: 12, maxLength: 12, errorMessage: 'Please enter a valid mobile number for UAE (9-12 digits)'} },
]
dropdownVisible=false;
 formData:any = {};
mobileNumber:any;
  projectList:Project[]=[]
selectedCountryCodeVal:any=''
taglineDescription:any = '';
avgresponsetime:any = '';
starRating:any = '';
  showOverlay = false;
  private ytPlayer: any;
  private modalRef: NgbModalRef | null = null;
  accordionDropdownUrl: string = '';
  arrowDownUrl: string = '';
  checkboxUncheckedUrl: string = '';
  checkboxCheckedUrl: string = '';
  closeBtnUrl: string = '';
  chevronCircleDownUrl: string = '';
  review: any = {
    ratingValue: 0
  };

  featuredProjects = [
    {
      images: [
        '../../../../assets/images/sample-images/interior-Img1.jfif',
        '../../../../assets/images/sample-images/interior-Img2.jfif',
        '../../../../assets/images/sample-images/interior-Img3.jpg',
        '../../../../assets/images/sample-images/interior-Img4.jpg',
      ],
      title: 'Timeless Elegance',
      description: 'Think graceful furnishings, neutral color palettes, and subtle luxury for a space that exudes enduring charm and sophistication.'
    },
    {
      images: [
       '../../../../assets/images/sample-images/interior-Img1.jfif',
        '../../../../assets/images/sample-images/interior-Img2.jfif',
        '../../../../assets/images/sample-images/interior-Img3.jpg',
        '../../../../assets/images/sample-images/interior-Img4.jpg',
      ],
      title: 'Modern Minimalist',
      description: 'Embrace clean lines, functional design, and a clutter-free aesthetic for a contemporary living space.'
    },
    // {
    //   images: [
    //    '../../../../assets/images/sample-images/interior-Img1.jfif',
    //     '../../../../assets/images/sample-images/interior-Img2.jfif',
    //     '../../../../assets/images/sample-images/interior-Img3.jpg',
    //     '../../../../assets/images/sample-images/interior-Img4.jpg',
    //   ],
    //   title: 'Rustic Charm',
    //   description: 'Create a warm and inviting space with natural materials, earthy tones, and cozy textures.'
    // },
    // {
    //   images: [
    //    '../../../../assets/images/sample-images/interior-Img1.jfif',
    //     '../../../../assets/images/sample-images/interior-Img2.jfif',
    //     '../../../../assets/images/sample-images/interior-Img3.jpg',
    //     '../../../../assets/images/sample-images/interior-Img4.jpg',
    //   ],
    //   title: 'Rustic Charm',
    //   description: 'Create a warm and inviting space with natural materials, earthy tones, and cozy textures.'
    // }
  ];
  ratingPercentages: { [key: number]: number } = {};
  connectForm!: FormGroup;
  selectedStakeholder:any
    addFavProjectName:any=''
     existingProjAndCreatenew=false
    isCardFav=false
    favProjList=[]; 
    showSuccess=false
 selectedFavId:any;
  private appComponent: AppComponent;
  public baseUrl = environment.baseUrl;
  public shareUrl: string;
  public shareTitle: string = 'Check out this amazing portfolio!';
  public shareText: string = 'I found this amazing portfolio on Inweaver. Take a look!';
  public copyButtonText = 'Copy';
  private copyButtonTimeout: any;
  public displayUrl: string = '';
  removeFavId=''
  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private commonService: CommonServiceLayerService ,
    private injector: Injector,
    private http: CommonServiceLayerService,
    private sanitizer: DomSanitizer,
    private loaderService: LoaderServiceService,
    private sharedState: SharedStateService,
    private cdRef: ChangeDetectorRef,
    private overlayService: CommonServiceLayerService,
    private fb: FormBuilder
) {
  this.baseurl = Config.BASE_POINT_JSON;
  // Set all image URLs using the correct base path
  this.accordionDropdownUrl = `/assets/images/portfolio-page/accordion-dropdown.svg`;
  this.arrowDownUrl = `/assets/images/arrow-down.svg`;
  this.checkboxUncheckedUrl = `/assets/images/view-all-contractors/checkbox-unchecked.svg`;
  this.checkboxCheckedUrl = `/assets/images/view-all-contractors/checkbox-checked.svg`;
  this.closeBtnUrl = `/assets/images/view-all-contractors/close-btn.svg`;
  this.chevronCircleDownUrl = `/assets/images/view-all-contractors/chevron-circle-down.svg`;

  // Log the URLs for debugging
  console.log('Image URLs:', {
    accordionDropdown: this.accordionDropdownUrl,
    arrowDown: this.arrowDownUrl,
    checkboxUnchecked: this.checkboxUncheckedUrl,
    checkboxChecked: this.checkboxCheckedUrl,
    closeBtn: this.closeBtnUrl,
    chevronCircleDown: this.chevronCircleDownUrl
  });

  // Set CSS variables immediately in constructor
  this.setCssVariables();

  this.currentUrl = window.location.href;
  this.shareUrl = encodeURIComponent(this.currentUrl);
  this.appComponent = this.injector.get(AppComponent);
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
  this.updateDisplayUrl();
}  
 setBudget(val: string) {
    this.formData.budget = val;
    this.onFormFieldChange();
  }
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
    onFormFieldChange() {
    this.validateForm();
    console.log('Current formData:', this.formData);
  }
   onCreateLinkClick() {
    this.isCreateLinkSelected = !this.isCreateLinkSelected;
    console.log('Create Link clicked, state:', this.isCreateLinkSelected);
    
    // Clear checkboxes regardless of state change
    this.connectForm.get('permission')?.setValue(false);
    this.connectForm.get('privacyPolicy')?.setValue(false);
    this.formData.permission = false;
    this.formData.privacyPolicy = false;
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
    // Enable/disable form controls based on state
    if (this.isCreateLinkSelected) {
      // Enable all form controls except checkboxes
      this.connectForm.get('zipCode')?.enable();
      this.connectForm.get('projectType')?.enable();
      this.connectForm.get('budget')?.enable();
      this.connectForm.get('whatsappNumber')?.enable();
      this.connectForm.get('countryCode')?.enable();
      
      // Clear project name and WhatsApp number
 
      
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
private setCssVariables() {
  // Log the CSS variables being set
  console.log('Setting CSS variables with URLs:', {
    accordionDropdown: this.accordionDropdownUrl,
    arrowDown: this.arrowDownUrl,
    checkboxUnchecked: this.checkboxUncheckedUrl,
    checkboxChecked: this.checkboxCheckedUrl,
    chevronCircleDown: this.chevronCircleDownUrl
  });

  document.documentElement.style.setProperty('--accordion-dropdown-url', `url(${this.accordionDropdownUrl})`);
  document.documentElement.style.setProperty('--arrow-down-url', `url(${this.arrowDownUrl})`);
  document.documentElement.style.setProperty('--checkbox-unchecked-url', `url(${this.checkboxUncheckedUrl})`);
  document.documentElement.style.setProperty('--checkbox-checked-url', `url(${this.checkboxCheckedUrl})`);
  document.documentElement.style.setProperty('--chevron-circle-down-url', `url(${this.chevronCircleDownUrl})`);
}

ngOnInit(): void {
    this.isLoggedIn = localStorage.getItem('isLoggedin') === 'true';
  // Loader will show for 2 seconds
  // Update Open Graph meta tags
  this.updateOpenGraphMetaTags();
   this.getProjectType();
  // Initialize Facebook SDK
  this.initializeFacebookSDK();
this.getfavProjects()
    this.getValidationData("+91")
    this.getConnProjects()
  // Get category ID from URL query parameters
  
  this.activatedRoute.queryParams.subscribe(params => {
    this.categoryid = params['id'];
    this.prevPageno = params['page'];
    this.stakeholderName = params['categoryName'];
    this.stakeholderId = params['categoryId'];
    console.log('Stakeholder ID:', this.categoryid);
    
    // Call getPortfolio with the category ID
    if (this.categoryid) {
      this.getPortfolio(this.categoryid);
    }
  });
  this.currentUrl =  window.location.href;
  console.log('Current URL:', this.currentUrl);
  const fullUrl = window.location.href;
  console.log('Full URL:', fullUrl);
  // Use simple Facebook sharer URL with dynamic URL
  this.facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullUrl)}`;
  console.log('Facebook URL:', this.facebookUrl);
  const title = encodeURIComponent('Check this out!');
  this.redditUrl = `https://www.reddit.com/submit?url=${encodeURIComponent(fullUrl)}&title=${title}`;
  
  this.twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(fullUrl)}&text=${title}`;
  // Instagram doesn't have a direct sharing API, so we'll use a copy to clipboard approach
  this.instagramUrl = 'javascript:void(0)';
  this.emailUrl = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`Check out this link: ${fullUrl}`)}`;
  this.whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(fullUrl)}`;
  // Load Swiper scripts
  this.loadSwiperScripts();
}
  gotoMyConnections() {
    this.appComponent.closeSideOverlay();
    this.router.navigate(['/home/my-connections']);
  }
readMoreClick(review:any,title:any,rating:any,body: TemplateRef<any>,footer: TemplateRef<any>,header:any){
  
  this.readMoreReview=review
this.readMoreTitle=title;
this.readMoreRating=rating; 
this.commonService.setOverlayTemplates({
  body,
  footer,
  header
});
this.appComponent.openModal(this.appComponent.shareModal);
}

private initializeFacebookSDK() {
  (window as any).fbAsyncInit = function() {
    (window as any).FB.init({
      appId: 'YOUR_FACEBOOK_APP_ID', // Replace with your Facebook App ID
      cookie: true,
      xfbml: true,
      version: 'v18.0'
    });
  };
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
        , requiresAuth: false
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
submitToMyFav(){
  if (!this.addConnProjectName || this.addConnProjectName.trim() === '') {
    this.errorMessage = 'Project Name is required';
    return;
  }
  this.errorMessage = '';
  this.AddToFav(this.addConnProjectName);
  this.showAddFavSuccess=true;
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
        requiresAuth:    localStorage.getItem("isLoggedin")=="true",
        options: { responseType: 'text' } // Expect plain text response
      };

      this.http.API_REQUEST(request).subscribe((response: any) => {
        console.log('AddToFav API response:', response); // <-- Log the response here
        if (response) {
          // Handle plain text response
          this.showAddFavSuccess = true;
           // Optionally show the message
               this.protfolioData.isFavourite = true;
      this.appComponent.showCustomToast('Service Provider saved successfully! You can view it anytime in the My Favourites.','success');
   
   
          // this.getCategoryDetails()
          
          // Show green, centered, fixed-bottom toaster
        return;
        }
       
      }, (error) => {
        console.error('AddToFav API error:', error);
      });
    } catch (error) { console.error(error) }
   
  }
allowOnlyNumbers(event: KeyboardEvent): boolean {
  // Allow: Backspace, Delete, Tab, Escape, Enter, Arrow keys, Home, End
  if (
    ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key) ||
    // Allow: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
    (event.ctrlKey && ['a', 'c', 'v', 'x'].includes(event.key.toLowerCase()))
  ) {
    return true;
  }
  // Block if not a number
  if (!/^[0-9]$/.test(event.key)) {
    event.preventDefault();
    return false;
  }
  return true;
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
loginClick(){
    this.closeOverLay()
    this.router.navigate(['/mobile-signin/signin']);
  }
    closeOverLay()
  {
    this.showAddFavSuccess=false;
    this.selectedProjectIds = [];
    this.appComponent.closeSideOverlay();
  }
shareOnFacebook() {
  const url = window.location.href;
  const shareUrl = `https://www.facebook.com/dialog/share?app_id=YOUR_APP_ID&href=${encodeURIComponent(url)}&display=popup&redirect_uri=${encodeURIComponent(url)}`;
  const width = 626;
  const height = 436;
  const left = (window.innerWidth - width) / 2;
  const top = (window.innerHeight - height) / 2;
  
  window.open(
    shareUrl,
    'facebook-share',
    `width=${width},height=${height},top=${top},left=${left},toolbar=0,status=0,scrollbars=1`
  );
}
toggleDropdown(event:any): void {

  // this.dropdownRef.nativeElement.classList.toggle('show');

  event?.stopPropagation();
   this.dropdownVisible = !this.dropdownVisible;
 }
getPortfolio(category:any){

try{
  let payLoad: any = {};
const request: RequestPayLoadFormat = {
  loadURL: Config.BASE_POINT_API + 'StakeHolder/Get/' + category,
  method: 'get',
  type: 'API',
  loader: true,
  payLoad: payLoad,
  hideErrorMessage: false,
   api: '',
        requiresAuth:    localStorage.getItem("isLoggedin")=="true", // Set to true if authentication is required
};

this.http.API_REQUEST(request).subscribe((response: any) => {

console.log(response)




if(response ){
  
  this.rawUrl = response.protfolioInfo.showreelURL;
  // Convert YouTube URL to embed format if it's a YouTube URL
  if (this.rawUrl && this.rawUrl.includes('youtube.com')) {
    const videoId = this.rawUrl.split('v=')[1]?.split('&')[0];
    if (videoId) {
      // No autoplay, controls=0, loop=1, and playlist=VIDEO_ID for minimal branding and no controls
      this.rawUrl = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&controls=0&showinfo=0&fs=0&disablekb=1&loop=1&playlist=${videoId}`;
    }
  }
  this.showreelSafeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.rawUrl);
   this.protfolioData.id = response.id;
  this.protfolioData.cardTitle = response.cardTitle;
  this.protfolioData.tagLine = response.protfolioInfo.tagLine;
  this.protfolioData.avgResponseTime=response.avgResponseTime;
  this.protfolioData.taglineDescription = response.protfolioInfo.description;
  this.protfolioData.bannerImage1 = response.protfolioInfo.bannerImage1Url;
  this.protfolioData.bannerImage2 = response.protfolioInfo.bannerImage2Url;
  this.protfolioData.avgresponsetime = response.avgresponsetime;
  this.protfolioData.showreellink=this.showreelSafeUrl
  this.protfolioData.starRating = response.starRating;
  this.protfolioData.starRatingPercentage = response.starRatingPercentage+'%'; // Assuming star rating is out of 5
  this.protfolioData.whyChooseUs=response.protfolioInfo.uniqueSellingPropositions;
  this.protfolioData.servicesOffered=response.protfolioInfo.servicesOffered;
  this.protfolioData.processandapproach=response.protfolioInfo.processAndApproaches;
this.protfolioData.isFavourite= response.isFavourite;
  this.protfolioData.rating1=response.ratingSummary['star_1']
  this.protfolioData.rating2=response.ratingSummary['star_2']
  this.protfolioData.rating3=response.ratingSummary['star_3']
  this.protfolioData.rating4=response.ratingSummary['star_4']
  this.protfolioData.rating5=response.ratingSummary['star_5']
  this.protfolioData.reviews=response.ratings;
  
  this.calculateRatingPercentages();
  
  this.protfolioData.projects=response.projects;
  
  // Update Open Graph meta tags after getting the data
  this.updateOpenGraphMetaTags();
}
  });
} catch (error: any) {
  console.error(error);
}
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
ngAfterViewInit(): void {
  // Wait for the YouTube API to be ready
  (window as any).onYouTubeIframeAPIReady = () => {
    this.initYouTubePlayer();
  };
  // If API is already loaded
  if ((window as any).YT && (window as any).YT.Player) {
    this.initYouTubePlayer();
  }
  // Initialize swipers after view is ready
  setTimeout(() => {
      this.initializeOuterSwiper();
      this.initializeInnerSwipers();
      this.initializeReviewSwiper();
    }, 100);
  }

initYouTubePlayer() {
  // Only initialize if the iframe exists
  const iframe = document.getElementById('showreel-iframe');
  if (!iframe) return;
  this.ytPlayer = new (window as any).YT.Player('showreel-iframe', {
    events: {
      'onStateChange': (event: any) => this.onPlayerStateChange(event)
    }
  });
}

onPlayerStateChange(event: any) {
  // 0 = ended
  if (event.data === 0) {
    this.showOverlay = true;
    this.cdRef.detectChanges(); // Force immediate overlay update
  }
  }

  private loadSwiperScripts(): void {
    // Load Swiper CSS
    const swiperCss = document.createElement('link');
    swiperCss.rel = 'stylesheet';
    swiperCss.href = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css';
    document.head.appendChild(swiperCss);

    // Load Swiper JS
    const swiperScript = document.createElement('script');
    swiperScript.src = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js';
    swiperScript.onload = () => {
      this.initializeOuterSwiper();
      this.initializeInnerSwipers();
      this.initializeReviewSwiper();
    };
    document.head.appendChild(swiperScript);
  }
gotoHome(){
  if(this.prevPageno==1){
    this.router.navigate(['/home/all-category']);}
    else   if(this.prevPageno==2){
      
      this.router.navigate(['/home/single-category'], {
        queryParams: {
          name:this.stakeholderName,
          id: this.stakeholderId
        }
 

})
    }else if(this.prevPageno==3){
      this.router.navigate(['/home/my-favourites']);
  }else if(this.prevPageno==4){
    this.router.navigate(['/home/my-connections']);
  }
}
  initializeOuterSwiper(): void {
    if (this.outerSwipers.length > 0) {
      const swiperElement = this.outerSwipers.first.nativeElement;
      this.outerSwiperInstance = new Swiper(swiperElement, {
        modules: [Navigation, Pagination],
        slidesPerView: 1.2,
        spaceBetween: 20,
        loop: true,
        centeredSlides: false,
        effect: 'slide',
        speed: 400,
        breakpoints: {
          576: {
            slidesPerView: 2.25,
            spaceBetween: 15,
          },
          992: {
            slidesPerView: 3,
            spaceBetween: 20,
            width: null,
            slidesPerGroup: 1,
            loop: false
          }
        },
        navigation: {
          nextEl: ".outer-swiper-next",
          prevEl: ".outer-swiper-prev",
          disabledClass: "swiper-button-disabled",
        },
        initialSlide: 0,
        noSwiping: false,
        noSwipingClass: 'swiper-no-swiping',
      });
    }
  }

  initializeInnerSwipers(): void {
   this.innerSwipers.forEach((swiperElement: ElementRef) => {
  const el: HTMLElement = swiperElement.nativeElement;
      const swiper = new Swiper(el, {
        modules: [Navigation, Pagination, EffectFade],
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true,
        effect: 'fade',
        fadeEffect: {
          crossFade: true
        },
        observer: true,
        observeParents: true,
        watchSlidesProgress: true,
        height: 280,
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
          disabledClass: "swiper-button-disabled",
        },
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
        },
        on: {
          init: (swiper: Swiper) => {
            swiper.slides.forEach((slide: HTMLElement) => {
              const img = slide.querySelector('img');
              if (img) {
                img.style.opacity = '1';
              }
            });
          }
        }
      });
      this.innerSwiperInstances.push(swiper);
    });
  }
  removeFavourites(stakeholderId:any) {
    console.log("HIIIIIIIIIII")
    
    if(this.removeFavId){
    stakeholderId=this.removeFavId
    }
    try {
  
      let payLoad: any = {};
  
  
  
       const request: RequestPayLoadFormat = {
        loadURL: Config.BASE_POINT_API + 'User/Favourites/Remove/' + this.protfolioData.id,
  
        method: 'delete',
        //  paramVal:country.id,
        type: 'API',
  
        loader: true,
  
        payLoad: payLoad,
  
        hideErrorMessage: false,
        api: '',
         requiresAuth: localStorage.getItem("isLoggedin") === "true" // Set to true if authentication is required
    
      };
  
  
  console.log(request)
  
      this.http.API_REQUEST(request).subscribe((response: any) => {
  let area=[]
  
        if (response) {
          console.log(response)
          this.protfolioData.isFavourite = false;
      this.closeModal();
        }
      })
    } catch (error) { console.error(error) }
  }
  initializeReviewSwiper(): void {
    this.reviewSwipers.forEach((swiperElement: ElementRef) => {
      const el: HTMLElement = swiperElement.nativeElement;
      const swiper = new Swiper(el, {
        modules: [Navigation, Pagination],
        slidesPerView: 3,
        slidesPerGroup: 1,
        spaceBetween: 30,
        loop: true,
        watchOverflow: true,
        observer: true,
        observeParents: true,
        navigation: {
          nextEl: ".review-swiper-right",
          prevEl: ".review-swiper-left",
          enabled: true,
          disabledClass: "swiper-button-disabled",
          lockClass: "swiper-button-lock",
          hiddenClass: "swiper-button-hidden"
        },
        breakpoints: {
          320: {
            slidesPerView: 1,
            slidesPerGroup: 1,
            spaceBetween: 10
          },
          768: {
            slidesPerView: 2,
            slidesPerGroup: 1,
            spaceBetween: 20
          },
          1024: {
            slidesPerView: 3,
            slidesPerGroup: 1,
            spaceBetween: 30
          }
        }
      });
      this.reviewSwiperInstances.push(swiper);
    });
  }
  // openSideOverlay(body: TemplateRef<any>, footer: TemplateRef<any>,header:String,index:any): void {

  //   if(!(localStorage.getItem('isloggedIn')=='true')){
  
  //     this.overlayService.setOverlayTemplates({
  //       body,
  //       footer,
  //       header
  //     });
  
  //     // Let app.component handle actually displaying the overlay
  //     document.body.style.overflow = 'hidden'; // Optional: prevent scroll
  //     const appRoot = document.querySelector('app-root') as any;
  //     if (appRoot && appRoot.component) {
  //       appRoot.component.openSideOverlay(); // If manually bootstrapped
  //     } else {
  //       // fallback via service if needed
  //     }
  //       // openSideOverlay(): void {
  //     const content = ``;
  //     this.appComponent.openSideOverlay();
  //   // }
  //     }else{
  //       //api call
  //      // this.router.navigate(['/home/portfolio'], { queryParams: { category: this.categorySelected } });
  //     }
  // }
  openSideOverlay(body: TemplateRef<any>, footer: TemplateRef<any>,header:String,index:any,stakeHolderId:any,isCardFav:any): void {
    this.selectedProjectIds = [];
    this.existingProjAndCreatenew=false
    this.isCardFav=isCardFav
    if(!isCardFav){
      this.selectedFavId=index;
    }
    let loggedin=localStorage.getItem('isLoggedin');
    if((localStorage.getItem('isLoggedin')=='true')){
      // this.AddToFav(stakeHolderId,index, 'test',false);
    }
    this.overlayService.setOverlayTemplates({
      body,
      footer,
      header,
      panelClass: "overlay-content-width-lg"
    });
    document.body.style.overflow = 'hidden'; // Optional: prevent scroll
    const appRoot = document.querySelector('app-root') as any;
    if (appRoot && appRoot.component) {
      appRoot.component.openSideOverlay(); // If manually bootstrapped
    } else {
      // fallback via service if needed
    }
    const content = ``;
    this.appComponent.openSideOverlay();
  }
  
  openModal(body: TemplateRef<any>, footer: TemplateRef<any>,header:String,) {
    this.commonService.setOverlayTemplates({
      body,
      footer,
      header
    });
    this.appComponent.openModal(this.portfolioShareModal);
  }

  closeModal() {
    this.appComponent.closeModal();
  }

  shareViaEmail() {
    const subject = encodeURIComponent(this.shareTitle);
    const body = encodeURIComponent(`${this.shareText}\n\n${this.currentUrl}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  }
onViewAllReviewClick(){
  // this.categoryid = params['id'];
  //   this.prevPageno = params['page'];
  //   this.stakeholderName = params['categoryName'];
  //   this.stakeholderId = params['categoryId'];
  this.router.navigate(['/home/view-all-review'], { 
    queryParams: { 
      id: this.categoryid,
      categoryName: this.stakeholderName ,
      categoryId: this.stakeholderId,
      page:2
    }})
}
  private updateOpenGraphMetaTags() {
    // Get the current URL and ensure it's properly formatted
    let fullUrl = window.location.href;
    fullUrl = fullUrl.replace(/\/$/, ''); // Remove trailing slash
    
    const title = this.protfolioData.cardTitle || 'Inweaver Portfolio';
    const description = this.protfolioData.taglineDescription || 'Check out this portfolio on Inweaver';
    const imageUrl = this.protfolioData.bannerImage1 || 'https://your-domain.com/default-image.jpg';

    // Update meta tags with properly formatted URLs
    this.updateMetaTag('og:title', title);
    this.updateMetaTag('og:description', description);
    this.updateMetaTag('og:url', fullUrl);
    this.updateMetaTag('og:image', imageUrl);
    this.updateMetaTag('og:type', 'website');
    
    // Log the meta tags for debugging
    console.log('Updated Open Graph Meta Tags:', {
      title,
      description,
      url: fullUrl,
      image: imageUrl
    });
  }

  private updateMetaTag(property: string, content: string) {
    let metaTag = document.querySelector(`meta[property="${property}"]`);
    if (!metaTag) {
      metaTag = document.createElement('meta');
      metaTag.setAttribute('property', property);
      document.head.appendChild(metaTag);
    }
    metaTag.setAttribute('content', content);
  }

  shareOnTwitter() {
    const text = encodeURIComponent(this.shareText);
    const url = `https://twitter.com/intent/tweet?text=${text}&url=${this.shareUrl}`;
    window.open(url, '_blank');
  }

  shareOnWhatsApp() {
    const text = encodeURIComponent(`${this.shareText} ${this.currentUrl}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  }

  private updateDisplayUrl() {
    if (this.currentUrl.length > 25) {
      this.displayUrl = this.currentUrl.substring(0, 25) + '...';
    } else {
      this.displayUrl = this.currentUrl;
    }
  }

  async copyShareLink() {
    try {
      await navigator.clipboard.writeText(this.currentUrl);
      
      // Change button text
      this.copyButtonText = 'Copied!';
      
      // Clear any existing timeout
      if (this.copyButtonTimeout) {
        clearTimeout(this.copyButtonTimeout);
      }
      
      // Set timeout to revert text back
      this.copyButtonTimeout = setTimeout(() => {
        this.copyButtonText = 'Copy';
            }, 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  }

  shareOnLinkedIn() {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${this.shareUrl}`;
    window.open(url, '_blank');
  }

  shareOnInstagram() {
    const url = `https://www.instagram.com/share?url=${this.shareUrl}`;
    window.open(url, '_blank');
  }

  private calculateRatingPercentages() {
    const totalReviews = this.protfolioData.reviews?.length || 0;
    if (totalReviews === 0) return;

    // Initialize counts for each rating
    const ratingCounts: { [key: number]: number } = {
      5: 0,
      4: 0,
      3: 0,
      2: 0,
      1: 0
    };

    // Count reviews for each rating
    this.protfolioData.reviews?.forEach(review => {
      const rating = Math.round(review.ratingValue);
      if (rating >= 1 && rating <= 5) {
        ratingCounts[rating]++;
      }
    });

    // Calculate percentages
    Object.keys(ratingCounts).forEach(rating => {
      const count = ratingCounts[Number(rating)];
      this.ratingPercentages[Number(rating)] = (count / totalReviews) * 100;
    });
  }

  openShareModal(body: TemplateRef<any>, footer: TemplateRef<any>,header:String,index:any) {
    this.commonService.setOverlayTemplates({
      body,
      footer,
      header
    });
    this.appComponent.openModal(this.appComponent.shareModal);
  }

  setShowFooter(value: boolean) {
    this.sharedState.setShowFooter(value);
  }
  onSaveClick() {
    console.log('Form submitted:', this.connectForm.value);
    if(!this.connectForm.invalid)
    {
    this.addconnection()
    }
  }
  addconnection(){
    
    let isprojectadded = false;
    let addedProjList: string[] = [];
    
   
  this.favProjList.forEach((item:any)=>{
      if(item.id==this.categoryid){
        if(item.projectNames.includes(this.connectForm.get('projectName')?.value)){
  isprojectadded=true
  addedProjList.push(item.cardTitle)
        }
      
      }})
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
        stakeholderList: [this.categoryid]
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
  getConnections() {
    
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
   
      console.log('Request before API_REQUEST:', request);
      this.http.API_REQUEST(request).subscribe((response: any) => {
       if(response){
        let dataList:any[]=[]
        console.log(response)
      
        this.connectionList=response
        console.log(this.connectionList)
       }
      })
    } catch (error) { console.error(error) }
  }
  gotoMyConnect(){
    this.appComponent.closeSideOverlay();
    this.router.navigate(['/home/my-connections']);
  }
  get countryValidationKeys(): string[] {
    return this.countryValidation1.flatMap(obj => Object.keys(obj));
  }
  clearProjectNameError() {
    this.errorMessage = '';
  }
  onAddConnectionClick(body: TemplateRef<any>, footer: TemplateRef<any>, header: string, index: any, stakeHolderId: any, isCardFav: any) {
 console.log(this.protfolioData)
    this.showSuccess=false;
 
    this.overlayService.setOverlayTemplates({
      body,
      footer,
      header,
      panelClass: "overlay-content-width-lg"
    });

    // Let app.component handle actually displaying the overlay
    document.body.style.overflow = 'hidden';
    
    // Use the injected appComponent to open the side overlay
    this.appComponent.openSideOverlay();
  }
   
}
