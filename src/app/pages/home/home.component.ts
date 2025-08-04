import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, ViewChild, OnInit, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgZone } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { CarouselModule } from 'ngx-bootstrap/carousel';
import { HeaderComponent } from '../../components/header/header.component';
import { CategoryComponent } from './category/category.component';
import { IwCarouselModule } from '../../components/iw-carousel/iw-carousel.module';
import { ToastrComponent } from '../../components/toastr/toastr.component';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../services/common-service-layer.service';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { IwCarouselComponent } from '../../components/iw-carousel/iw-carousel.component';
import { Detail } from '../../interface';
import { CategoryServiceService } from '../../services/categoryService/category-service.service';
import { AppComponent } from '../../app.component';
import { SharedStateService } from '../../services/shared-state.service';

interface category{
  id: string,
        name: string,
        ranking: number,
        starRating: number,
        stakeHolderType: string,
        imagesForCards:string[],
        projectsExecutedViaApp:string
}

interface GroupedDetails {
  [key: string]: Detail[]; // Using a string index to allow dynamic keys
}
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, NgSelectModule,RouterModule, FormsModule, CarouselModule, HeaderComponent, CategoryComponent, IwCarouselComponent, ToastrComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})

export class HomeComponent implements OnInit {
  categorySelected='';
  isShowAll=true;
  ismyAcc=false
  @ViewChild('owlCar') owlCar!: any;
  isMenuOpen = false;

  itemsPerSlide = 2.5;
  singleSlideOffset = true;

  slidesChangeMessage = '';

  slides = [
    { image: '../../../assets/images/int_designer.svg' },
    { image: '../../../assets/images/architect.svg' },
    { image: '../../../assets/images/int_designer.svg' },
    { image: '../../../assets/images/architect.svg' },
    { image: '../../../assets/images/int_designer.svg' },
  ];
  gotoSpDashboard(){
    this.router.navigate(['/home/service_provider_dashboard']);
  }
  onSlideRangeChange(indexes: number[] | void): void {
    this.slidesChangeMessage = `Slides have been switched: ${indexes}`;
  }
  isLoggedin = false
  categoryList: any = [{
    id: 1,
    icon: "../../../assets/images/int_designer.svg",
    name: "Interior Designers"
  },
  {
    id: 2,
    icon: "../../../assets/images/architect.svg",
    name: "Architects"
  },
  {
    id: 3,
    icon: "../../../assets/images/project_manager.svg",
    name: "Project Managers"
  },
  {
    id: 4,
    icon: "../../../assets/images/cost_ctn.svg",
    name: "Cost Consultants"
  },
  {
    id: 4,
    icon: "../../../assets/images/legal_ctn.svg",
    name: "Legal Consultants"
  },
  ]
  dataLoaded=false;
  public searchTerm: string | undefined;
  location!: string;
  searchItems = [{ name: 'Interior Designers' }, { name: 'Architects' }];
  locationItems = [{ name: 'New York' }, { name: 'Los Angeles' }];
  showFav = true;
  constructor(private ngZone: NgZone,private elementRef: ElementRef,private router: Router,private cdRef: ChangeDetectorRef, private http: CommonServiceLayerService,private categoryListService:CategoryServiceService, private appComponent: AppComponent, private sharedState: SharedStateService) {

  }
  public selectedLocation = { id: 1, name: 'Bangalore' };
  public selectedSearchItem = null;
  menuVisible = false;
  selectedCityName: any;
searchLabel=''
  categorygroupedDetails: any[]=[];
  @ViewChild('collapseMenu') collapseMenu!: ElementRef;
  @ViewChild('searchInput') searchInput!: ElementRef;
  isSmallScreen = false;
  @ViewChild('categoryPanelTemplate') categoryPanelTemplate!: TemplateRef<any>;
@ViewChild('accountContainer', { static: false }) accountContainerRef!: ElementRef;
  showFooter = false;
userType:any=''
  ngOnInit(): void {
    this.userType=localStorage.getItem('user_type')
        document.addEventListener('click', this.closeDropdownOnOutsideClick.bind(this));
    this.isLoggedin=(localStorage.getItem('isLoggedin')=='true')?true:false;
    this.categoryChunks = this.chunkCategories(this.categoryList, 2);
    // this.getCategoryDetails();
    console.log(localStorage.getItem('access_token'))
    // if(localStorage.getItem('access_token')){
    // this.isLoggedin=(localStorage.getItem('access_token')=='true')?true:false;
    // }else{
    //   this.isLoggedin=false
    // }
    this.initializeSidebarFunctionality();
    this.sharedState.showFooter$.subscribe((val: boolean) => {
      this.showFooter = val;
      this.cdRef.markForCheck();
    });
  }

  getObjectKeys(obj: any){

    console.log(obj)
    const keys = this.categorygroupedDetails
  .filter(obj => {
    const value = Object.values(obj)[0];  // Get the value of the first (and only) key
    return Array.isArray(value) && value.length > 0;  // Check if it's a non-empty array
  })
  .map(obj => Object.keys(obj)[0]); 
 this.searchLabel=keys[0]+','+keys[1]+'...'
 console.log( keys)

  }
  goto(page:any) {
     this.toggleMobileMenu()
    if(page=='login'){
    this.router.navigate(['/mobile-signin/signin']);
    }
    if(page=='profile'){
      this.router.navigate(['/home/profile']);
    }
  }
gotoProfile() {
  this.router.navigate(['/home/profile']);
}
// @HostListener('document:click', ['$event'])
// handleOutsideClick(event: MouseEvent): void {
//   
//   // const clickedInside = this.accountDropdownRef.nativeElement.contains(event.target);
//   // if (!clickedInside) {
//   //   this.ismyAcc = false;
//   //   this.cdRef.detectChanges(); // trigger view update
//   // }
// }



  // Clean up the event listener when the component is destroyed
  ngOnDestroy(): void {
  //  document.removeEventListener('click', this.onDocumentClick);
    //  document.removeEventListener('click', this.closeDropdownOnOutsideClick.bind(this));
  
  }
  loginClick(){
    this.router.navigate(['/mobile-signin/signin']);
  }
  gotoMyfav(){
  //  if(localStorage.getItem("isLoggedin")=="true")
  //  {
    this.toggleMobileMenu()
    this.router.navigate(['/home/my-favourites']);
  //  }else{
    
  //  }
  }
  gotoMyConn(){
    // if(localStorage.getItem("isLoggedin")=="true")
    //   {
    this.toggleMobileMenu()
    this.router.navigate(['/home/my-connections']);
      // }
  }
  myAccountClick(event: Event): void {
    event.stopPropagation();
    this.ismyAcc = !this.ismyAcc;
       const bodyOverlay = document.querySelector('.my-account-dropdown');
      if (this.ismyAcc) {
       
      // document.body.classList.add('no-scroll');
      bodyOverlay?.classList.add('active');
    } else {
      // document.body.classList.remove('no-scroll');
      bodyOverlay?.classList.remove('active');
    }
    // Toggle the body-overlay and no-scroll classes
  
  }
  toggleMobileMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    // Toggle the body-overlay and no-scroll classes
    const bodyOverlay = document.querySelector('.body-overlay');
    if (this.isMenuOpen) {
      document.body.classList.add('no-scroll');
      bodyOverlay?.classList.add('active');
    } else {
      document.body.classList.remove('no-scroll');
      bodyOverlay?.classList.remove('active');
    }
  }
  carouselOptions: OwlOptions = {


    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 400,
    nav: false,
    navText: ['', ''],
    center: false,
    items: 5,
    autoHeight: true,

    startPosition: 0,
    responsive: {
      0: {
        items: 2.4
      },
      100: {
        items: 2.5
      },
      750: {
        items: 4.5
      },
    }
  };
    closeDropdownOnOutsideClick(event: Event) {
    const clickedInside = this.accountContainerRef?.nativeElement?.contains(event.target);
    if (!clickedInside) {
      this.ismyAcc = false;
    }
  }
 
@HostListener('document:click', ['$event'])
onDocumentClick(event: MouseEvent) {
  this.ngZone.run(() => {
    const targetElement = event.target as HTMLElement;

    // Handle my-account dropdown outside click
    if (this.accountContainerRef && !this.accountContainerRef.nativeElement.contains(targetElement)) {
      this.ismyAcc = false;
      const bodyOverlay = document.querySelector('.my-account-dropdown');
      if (this.ismyAcc) {
        // document.body.classList.add('no-scroll');
        bodyOverlay?.classList.add('active');
      } else {
        // document.body.classList.remove('no-scroll');
        bodyOverlay?.classList.remove('active');
      }
      this.cdRef.detectChanges(); // Trigger change detection if necessary
    }

    // Handle input field hide/show
    const clickedInside = targetElement.closest('.input-container');
    if (!clickedInside && !this.searchQuery) {
      this.showCategorySearch = false;
      this.isInputVisible = false;
    } else {
      this.showCategorySearch = true;
      this.isInputVisible = true;
    }
  });
}

  categoryLists = [{ img: "", name: "architect1" }, { img: "", name: "architect2" }, { img: "", name: "architect3" }]
  cities3 = [
  ];
  items = [{ name: "a", id: 1 }]
  showCategorySearch = false;
  selectedItem: any;

  categoryChunks: any[] = [];
  isInputVisible = false; // To toggle input visibility
  searchQuery = ''; // To hold the search query

  currentIndex = 0;

  goToPrevious() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  goToNext() {
    if (this.currentIndex < this.categoryChunks.length - 1) {
      this.currentIndex++;
    }
  }
  goToHome() {
   this.router.navigate(['/home/all-category']);
  }
  logout() {
    this.http.logout()
  }
  toggleInput() {

    this.isInputVisible = !this.isInputVisible; // Toggle visibility
    this.showCategorySearch = true
    this.isInputVisible = true;

    if (this.isInputVisible) {
      setTimeout(() => {
        this.searchInput.nativeElement.focus(); // Focus the input after it's rendered
      }, 0); // Use a timeout to allow for rendering
    }

  }


  // groupByCategory(details: any[]) {

 
  //   return details.reduce((acc, curr) => {
  //     if (!acc[curr.stakeHolderType]) {
  //       acc[curr.stakeHolderType] = [];
  //     }
  //     acc[curr.stakeHolderType].push(curr);
  //     return acc;
  //   }, {});
  // }
  toggleMenu() {

    this.isMenuOpen = !this.isMenuOpen;
  }
  onsearchclick() {

    this.showCategorySearch = true
    this.isInputVisible = true;

    if (this.isInputVisible) {
      setTimeout(() => {
        this.searchInput.nativeElement.focus(); // Focus the input after it's rendered
      }, 0); // Use a timeout to allow for rendering
    }

  }
  chunkCategories(arr: any[], chunkSize: number) {

    const result = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      result.push(arr.slice(i, i + chunkSize));
    }
    return result;
  }

  getCategoryDetails() {
    try {

      
      let payLoad: any = {};
      payLoad={cityDetails:{id:"f72bad7b-7568-4f4d-a225-f97827e8ab71"}}
      //  payLoad.id = 'd2094168-ebc4-448b-9a76-8c643a7d2130';
      // payLoad.city = "Bangalore",
      //   payLoad.countye_Code = "91",
      //   payLoad.country_Name = "India",
      //   payLoad.state = "Karnataka",
      //   payLoad.Area = "Some Nagar",
      //   payLoad.zip_Code = "123456"


      const request: RequestPayLoadFormat = {

        api: 'GET_CATEGORY_DETAILS',

        method: 'post',

        type: 'API',

        loader: true,

        payLoad: payLoad,

        hideErrorMessage: false
      };



      this.http.API_REQUEST(request).subscribe((response: any) => {


        if (response) {
          console.log(response)
          // const ArchitectList=[...new Set(response.map((item:category) => item.stakeHolderType))];
          // console.log(ArchitectList)
          // const groupList=[...new Set(response.map((item:category) => item.stakeHolderType))];
          // console.log(groupList)
          // let categorydict : { [key: string]: any[] } = {};
          // groupList.forEach((data)=>{
          //  categorydict[data] = [];
          // })
          // const apiResponse=response;
          // apiResponse.forEach((item)=>{
          //   if (categorydict.hasOwnProperty(item.stakeHolderType)) {
          //     categorydict[item.stakeHolderType].push(item); // Push the item to the corresponding key's array
          //   }
          // })
          // console.log(categorydict)
          this.dataLoaded = true;
          this.categorygroupedDetails = response.groupedResponse;
          console.log(this.categorygroupedDetails);
          this.categoryListService.setCategory(this.categorygroupedDetails);
          console.log("HOME",this.categorygroupedDetails)
          const keys=this.getObjectKeys(this.categorygroupedDetails)
          console.log(keys)
        } 
      })
    } catch (error) { console.error(error) }
  }
  getGroupedKeys() {
    return Object.keys(this.categorygroupedDetails);
  }
  @HostListener('window:resize', ['$event'])

  onResize(event: Event) {

    this.isSmallScreen = window.innerWidth < 990;
    // this.reinitializeCarousel();
  }

  // Method to reinitialize carousel options
  reinitializeCarousel() {
    this.carouselOptions.items = this.getNewItemCount(); // Update item count based on new size
    this.destroyCarousel()
    this.carouselOptions = {


      loop: true,
      mouseDrag: true,
      touchDrag: true,
      pullDrag: true,
      dots: false,
      navSpeed: 400,
      nav: false,
      navText: ['', ''],
      center: false,
      items: 5,
      autoHeight: true,

      startPosition: 0,
      responsive: {
        0: {
          items: 2.4
        },
        100: {
          items: 2.4
        },
        750: {
          items: 4.5
        },
      }
    };
    // this.owlCar.refresh(); // Refresh the carousel
  }
  destroyCarousel() {
    if (this.owlCar) {
     // this.owlCar.destroy(); // Use destroy method to clean up the carousel
    }
  }
  getNewItemCount(): number {
    const width = window.innerWidth;
    if (width < 600) {
      return 1;
    } else if (width < 900) {
      return 2;
    } else {
      return 3;
    }
  }
  onViewAll(category:any){
console.log(category)
this.isShowAll=false;
this.categorySelected=category;
  }

  private initializeSidebarFunctionality(): void {
    // Add click event listener to overlay
    const overlay = document.querySelector('.body-overlay');
    if (overlay) {
      overlay.addEventListener('click', () => this.closeAllSidebars());
    }

    // Add click event listener to document for outside clicks
    document.addEventListener('click', (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      
      // Ignore clicks on overlay
      if (target.classList.contains('body-overlay')) return;

      // Ignore clicks on toggle buttons
      if (this.isToggleButtonClick(target)) return;

      // Close sidebars if click is outside
      if (!this.isInsideSidebar(target)) {
        this.closeAllSidebars();
      }
    });
  }

  openSideOverlay(sidebarId: string) {
    this.isMenuOpen = true;
    document.body.classList.add('no-scroll');
  }

  closeAllSidebars() {
    this.isMenuOpen = false;
    document.body.classList.remove('no-scroll');
  }

  private isToggleButtonClick(target: HTMLElement): boolean {
    const toggleButtons = document.querySelectorAll(
      '.mobile-menu-opener, .filter-opener, .mobile-menu-hamburger, .filter-close'
    );
    return Array.from(toggleButtons).some(btn => btn.contains(target));
  }

  private isInsideSidebar(target: HTMLElement): boolean {
    const sidebars = document.querySelectorAll('.mobile-menu, .filter');
    return Array.from(sidebars).some(sidebar => sidebar.contains(target));
  }

  openCategoryPanel(): void {
    const content = this.categoryPanelTemplate.elementRef.nativeElement.innerHTML;
    this.appComponent.openSideOverlay(content);
  }

  closeSideOverlay(): void {
    
    this.appComponent.closeSideOverlay();
  }

  openCategories(): void {
    this.appComponent.openSideOverlay();
  }
}
