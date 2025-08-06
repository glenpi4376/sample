import { Component, ElementRef, Input, QueryList, TemplateRef, ViewChildren, ChangeDetectorRef } from '@angular/core';
import { CarouselModule } from 'ngx-bootstrap/carousel/carousel.module';
import { CarouselComponent } from 'ngx-owl-carousel-o';
import { IwCarouselModule } from '../../../components/iw-carousel/iw-carousel.module';
import { CommonModule } from '@angular/common';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';
import { Router } from '@angular/router';
import { CategoryServiceService } from '../../../services/categoryService/category-service.service';
import { CategoryComponent } from '../category/category.component';
import { ToasterService } from '../../../components/toaster/toaster.service';
import { ToastrService } from '../../../components/toastr/toastr.service';
import { CardListComponent } from '../card-list/card-list.component';
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';
import { AppComponent } from '../../../app.component';
import { LoaderServiceService } from '../../../components/loader/loader-service.service';
import { FormsModule } from '@angular/forms';
import { SharedStateService } from '../../../services/shared-state.service';
import { Config } from '../../admin/config/config';
import { trigger, transition, style, animate } from '@angular/animations';
import { FooterComponent } from '../../../components/footer/footer.component';
import { error } from 'jquery';

interface addedProj {
  id: string;
  name: string;
  stakeHolderIds:string;
}
interface ProjectType {
  id: number;
  label: string;
  selected: boolean;
  value: string;
}
@Component({
  selector: 'app-home-all-category',
  standalone: true,
  imports: [IwCarouselModule, CommonModule, CategoryComponent, CardListComponent, FormsModule, FooterComponent],
  templateUrl: './home-all-category.component.html',
  styleUrl: './home-all-category.component.scss',
  animations: [
    trigger('modalAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-40px)' }),
        animate('300ms cubic-bezier(0.4,0,0.2,1)', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('300ms cubic-bezier(0.4,0,0.2,1)', style({ opacity: 0, transform: 'translateY(-40px)' }))
      ])
    ])
  ]
})
export class HomeAllCategoryComponent {
  existingProjAndCreatenew=false
  showCatergory:any[]=[]
  favProjList: addedProj[]=[];
  projTypeList: ProjectType[] = [];
  selectedProjectIds: string[] = [];
  swiper!: Swiper;
  selectedFavId:any;
  isCardFav=false;
  @ViewChildren('swiperRef') swiperElements!: QueryList<ElementRef>;
swiperInstances: Swiper[] = [];
  turnkeyContractors: any[] = [];
  deleteProjectId=''
  deleteProjectName=''
  categoryFullList: any = [

    {
      id: null,
      icon: "./assets/images/homepage/Turnkey.svg",
      name: "Turnkey Contractors",
      def:"Turnkey Contractors"
    },
    {
      id: null,
      icon: "./assets/images/homepage/interior-design.svg",
      name: "Interior Designers",
      def:"Interior Designers"
    },
    {
      id:null,
      icon: "/assets/images/homepage/consultants.svg",
      name: "Expert Consultants",
      def:"Consultants"
    }
  ];
  sortedCategory: any[] = [];
  categorySelected = '';
  template!: TemplateRef<any>;
  isLoggedIn=false;
  isLoginOpen = false;
  linkToShare = 'https://www.figma.com/design/PQhqvBhJCcbIE5Lvp8OHdm/Inweaver-New?node-id=774-43851&node-type=frame&m=dev';
  @Input() categorygroupedDetails: any[] = [];
  popoverClass = 'filter-popover-all-category';
  showAddFavSuccess=false;
  addFavProjectName: string = '';
  removeFavId:any=''
  showFooter = false;
  showModal = false;
  categoryCardList:any[]=[]
  selectedProjectId: string = '';
  constructor(
    private router: Router,
    private toastr: ToastrService,
    private http: CommonServiceLayerService,
    private commonService: CommonServiceLayerService,
    private categoryListService: CategoryServiceService,
    private toastService: ToasterService,
    private appComponent: AppComponent,
    private cdr: ChangeDetectorRef,
    private overlayService: CommonServiceLayerService ,// Replace 'any' with the actual type if available
  
    private loaderService: LoaderServiceService,
    private sharedState: SharedStateService
  ) {}

  ngOnInit(): void {
    console.log('ngOnInit called in HomeAllCategoryComponent');
    
    this.getCategoryDetails();
    this.getfavProjects()
    this.isLoggedIn = localStorage.getItem('isLoggedin') === 'true';
    this.sharedState.showFooter$.subscribe((val: boolean) => {
      this.showFooter = val;
      this.cdr.markForCheck();
    });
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

initSwipers() {
  // Destroy any previous instances
  this.swiperInstances.forEach(instance => instance.destroy(true, true));
  this.swiperInstances = [];

  setTimeout(() => {
    this.swiperElements.forEach((swiperRef: ElementRef) => {
      const el = swiperRef.nativeElement as HTMLElement;
      const paginationEl = el.querySelector('.swiper-pagination');
      const nextEl = el.querySelector('.swiper-button-next');
      const prevEl = el.querySelector('.swiper-button-prev');

      const instance = new Swiper(el, {
        slidesPerView: 1,
        spaceBetween: 10,
        loop: true,
        autoplay: {
          delay: 3000,
          disableOnInteraction: false
        },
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

  
 
  loginClose(){
    this.isLoginOpen = false;
  }
  closeOverLay()
  {
    this.showAddFavSuccess=false;
    this.selectedProjectIds = [];
    this.appComponent.closeSideOverlay();
  }
  loginClick(){
    this.closeOverLay()
    this.router.navigate(['/mobile-signin/signin']);
  }
  showSuccess(template: TemplateRef<any>) {
    // Pass the TemplateRef as the first argument, and the options (classname, delay) as the second argument
    this.toastService.show(template, {
      classname: 'bg-success text-light',
      delay: 10000,
    });
  }

  showTextToast() {
    // Pass a string message and options (classname, delay) as the second argument
    this.toastService.show('This is a success message', {
      classname: 'bg-info text-dark',
      delay: 3000,
    });
  }
  linkToCopy: string = 'https://example.com';

  // Function to copy the link to the clipboard
  copyLink() {
    // Use Clipboard API to copy the link
    navigator.clipboard.writeText(this.linkToCopy)
      .then(() => {
        alert('Link copied to clipboard!');
      })
      .catch((err) => {
        console.error('Error copying link: ', err);
      });
  }
  shareLinkOnWhatsApp() {
    // Encode the message and link
    const message = encodeURIComponent("Check this out: " + this.linkToShare);

    // Detect if the user is on mobile or desktop
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    let url: string;

    if (isMobile) {
      // Mobile: Use the wa.me URL for opening the WhatsApp app
      url = `https://wa.me/?text=${message}`;
    } else {
      // Desktop: Use the web.whatsapp.com URL for WhatsApp Web
      url = `https://web.whatsapp.com/send?text=${message}`;
    }

    // Open the appropriate WhatsApp URL in a new tab
    window.open(url, '_blank');
  }
  getfavProjects() {
    
    try {
      let payLoad: any = {};
      
      const request: RequestPayLoadFormat = {
        api: 'GET_FAV_HOME',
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
        response.forEach((item:any)=>{
          if(dataList.length<4){
          dataList.push({id:item.id,name:item.projectName,stakeHolderIds:item.stakeHolderIds[0]})
          }
        })
        this.favProjList=dataList
        console.log(this.favProjList)
       }
      })
    } catch (error) { console.error(error) }
  }
  showAddNewProj(){
    
    this.existingProjAndCreatenew=true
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
         
          if (this.sortedCategory && Array.isArray(this.sortedCategory)) {
                  this.sortedCategory.forEach((group: any) => {
  const key = Object.keys(group)[0];
  
  const arr = group[key];
  if (Array.isArray(arr)) {
    const obj = arr.find((item: any) => item.id == stakeholderId);
    if (obj) {
      obj.isFavourite = false;
      this.closeModal();
        }
          }
        
     
      
        })}}
      })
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
  getCategoryDetails() {
    try {
      let payLoad: any = {};
      payLoad={cityDetails:{id:"f72bad7b-7568-4f4d-a225-f97827e8ab71"}}

      const request: RequestPayLoadFormat = {
        api: 'GET_CATEGORY_DETAILS',
        method: 'post',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false,
        requiresAuth: localStorage.getItem("isLoggedin")=="true" // Set to true if authentication is required
      };

      this.http.API_REQUEST(request).subscribe({
        next: (response: any) => {
        if (response) {
         console.log(response)
          this.categorygroupedDetails = response.groupedResponse;
          console.log(this.categorygroupedDetails);
          this.categoryListService.setCategory(this.categorygroupedDetails);
          
          this.sortedCategory=[]
          this.categoryFullList.forEach((category:any) => {
            let id=null
            // Find the matching object in categorygroupedDetails
            const group = this.categorygroupedDetails.find(group => {
              
              const groupName = Object.keys(group)[0]; // Extract the key (name)
              if(group[groupName].length){
              id=group[groupName][0]['stakeHolderTypeId'];
              return groupName === category.def; // Check if name matches
            }
            else{
              return
            }
            });
          
            // Only push to sortedList if a match was found
//             let val:any=(Object.values(group))[0]
//             if (val.length>0) {
// category.id=id; 
if(group){
              this.sortedCategory.push(group);
            }
           // }
          });
          
          console.log(this.sortedCategory);

          // Populate showCatergory if def exists in sortedCategory
          this.showCatergory = [];
          this.categoryFullList.forEach((cat: any) => {
            const exists = this.sortedCategory.some(group => Object.keys(group)[0] === cat.def);
            if (exists) {
              cat.id = this.getStakeHolderTypeIdForCategory(cat.def);
              this.showCatergory.push(cat);
            }
          });
        } 
      },
      error: (error: any) => {
        console.error('Error fetching category details:', error);
         localStorage.setItem('isLoggedin', 'false');
      this.getCategoryDetails();
      console.error(error) 
    
      
      }})
    } catch (error) {
      
      localStorage.setItem('isLoggedin', 'false');
      this.getCategoryDetails();
      console.error(error) }
  }
 
  gotoMyfav(){
    this.router.navigate(['/home/my-favourites']);
  }
  onViewAll(category:any,categoryId:any){
    console.log(categoryId)
    this.categorySelected=category;
    // if(categoryId){
  this.router.navigate(['/home/single-category'], {
  queryParams: {
    name:category,
    id: categoryId
  }
});
    // }
  }
  gotToPortfolio(categoryid:any,stakeholderId:any){
    
    this.router.navigate(['/home/portfolio'], { 
      queryParams: { 
        id: categoryid,
        page:1
      }
    });
  }
  getObjectKeys(obj: any): string[] {
    return Object.keys(obj);
  }
  submitToMyFav() {
    if (!this.selectedProjectIds.length) {
      this.errorMessage = 'Please select a project';
      return;
    }
    const selectedProject = this.favProjList.find(
      proj => proj.id === this.selectedProjectIds[0]
    );
    if (selectedProject) {
      let id = selectedProject.id;
      this.addFavProjectName = selectedProject.name;
      if (!this.addFavProjectName || this.addFavProjectName.trim() === '') {
        this.errorMessage = 'Project Name is required';
        return;
      }
      this.AddToFav(this.selectedFavId,)
      // Use selectedProject.id and selectedProject.name as needed
    } else {
      console.warn('Selected project not found in favProjList');
    }
  }
  
  // Add method to handle checkbox selection
  onProjectSelectionChange(projectId: string, isChecked: boolean) {
    if (isChecked) {
      this.selectedProjectIds = [projectId]; // Only one selection allowed
    } else {
      this.selectedProjectIds = [];
    }
    console.log('Updated selected projects:', this.selectedProjectIds);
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
              id: data.id,
              label: data.projectType, 
              selected: false,
              value: data.projectType 
            });
          });
          this.projTypeList = listData;
        }
      });
    } catch (error) { console.error(error) }
  }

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
addtoFavSubmit(){
  if(this.isLoggedIn){
    this.AddToFav(this.selectedFavId);
    // Do NOT close the overlay here. The overlay will remain open and show the success message.
  }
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
        requiresAuth: true,
        options: { responseType: 'text' } // Expect plain text response
      };

      this.http.API_REQUEST(request).subscribe((response: any) => {
        console.log('AddToFav API response:', response); // <-- Log the response here
        if (response) {
          // Handle plain text response
          this.showAddFavSuccess = true;
           // Optionally show the message
           this.sortedCategory.forEach((group: any) => {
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

  openModal() {
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.appComponent.closeModal();
  }
  set errorMessage(value: string) {
    this._errorMessage = value;
    if (value) {
      setTimeout(() => {
        this._errorMessage = '';
        this.cdr.markForCheck();
      }, 5000);
    }
  }
  get errorMessage(): string {
    return this._errorMessage;
  }
  private _errorMessage: string = '';
  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  // Get stakeHolderTypeId for a given category def from sortedCategory
  getStakeHolderTypeIdForCategory(def: string): any {
    const dict = this.sortedCategory.find(group => Object.keys(group)[0] === def);
    if (dict) {
      const key = Object.keys(dict)[0];
      const valueArray = dict[key];
      if (valueArray && valueArray.length > 0) {
        return valueArray[0].stakeHolderTypeId;
      }
    }
    return null;
  }
  }

