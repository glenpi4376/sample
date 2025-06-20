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


@Component({
  selector: 'app-home-all-category',
  standalone: true,
  imports: [IwCarouselModule, CommonModule, CategoryComponent, CardListComponent],
  templateUrl: './home-all-category.component.html',
  styleUrl: './home-all-category.component.scss'
})
export class HomeAllCategoryComponent {
  swiper!: Swiper;
  @ViewChildren('swiperRef') swiperElements!: QueryList<ElementRef>;
swiperInstances: Swiper[] = [];
  turnkeyContractors: any[] = [];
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
  isLoginOpen = false;
  linkToShare = 'https://www.figma.com/design/PQhqvBhJCcbIE5Lvp8OHdm/Inweaver-New?node-id=774-43851&node-type=frame&m=dev';
  @Input() categorygroupedDetails: any[] = [];
  popoverClass = 'filter-popover-all-category';
  showAddFavSuccess=true;
  constructor(
    private router: Router,
    private toastr: ToastrService,
    private http: CommonServiceLayerService,
    private categoryListService: CategoryServiceService,
    private toastService: ToasterService,
    private appComponent: AppComponent,
    private cdr: ChangeDetectorRef,
    private overlayService: CommonServiceLayerService ,// Replace 'any' with the actual type if available
  
    private loaderService: LoaderServiceService
  ) {}

  ngOnInit(): void {
    this.getCategoryDetails();
    this.toastr.toast('error', 'Error', 'hi', true);

    // in button
    // this.copyLink()
    // this.shareLinkOnWhatsApp();

    // this.categorygroupedDetails= this.categoryListService.getCategory()
    // console.log(this.categorygroupedDetails)
    // categoryFullList: any[] = [
    //   {
    //     id: 1,
    //     icon: "../../../assets/images/int_designer.svg",
    //     name: "Interior Designers"
    //   },
    //   {
    //     id: 3,
    //     icon: "../../../assets/images/project_manager.svg",
    //     name: "Project Managers"
    //   },
    //   {
    //     id: 4,
    //     icon: "../../../assets/images/cost_ctn.svg",
    //     name: "Turnkey Contractors"
    //   },
    //   {
    //     id: 4,
    //     icon: "../../../assets/images/legal_ctn.svg",
    //     name: "Consultants"
    //   }
    // ];
    
    // Iterate through the categoryFullList to maintain the o
    // Iterate through the categoryFullList to maintain the order
    
    // const categoryList=this.categoryListService.getCategory()
    // if(!categoryList.length)
    // {
    // this.getCategoryDetails();
    // }else{
    //   this.categorygroupedDetails=this.categoryListService.getCategory()
    // }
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
    this.showAddFavSuccess=false
    this.appComponent.closeSideOverlay();
    // window.location.reload();
  }
  loginClick(){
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
        requiresAuth: false // Set to true if authentication is required
      };

      this.http.API_REQUEST(request).subscribe((response: any) => {
        if (response) {
          console.log(response)
          this.categorygroupedDetails = response.groupedResponse;
          console.log(this.categorygroupedDetails);
          this.categoryListService.setCategory(this.categorygroupedDetails);
          
          this.categoryFullList.forEach((category:any) => {
            let id=null
            // Find the matching object in categorygroupedDetails
            const group = this.categorygroupedDetails.find(group => {
              const groupName = Object.keys(group)[0]; // Extract the key (name)
              
              id=group[groupName][0]['stakeHolderTypeId'];
              return groupName === category.def; // Check if name matches
            });
          
            // Only push to sortedList if a match was found
            let val:any=(Object.values(group))[0]
            if (val.length>0) {
category.id=id; 
              this.sortedCategory.push(group);
            }
          });
          
          console.log(this.sortedCategory);
        } 
      })
    } catch (error) { console.error(error) }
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
        categoryId: stakeholderId,
        page:1
      }
    });
  }
  getObjectKeys(obj: any): string[] {
    return Object.keys(obj);
  }

 openSideOverlay(body: TemplateRef<any>, footer: TemplateRef<any>,header:String,index:any,stakeHolderId:any): void {

  let loggedin=localStorage.getItem('isLoggedin');
  // if((localStorage.getItem('isLoggedin')=='true')){

  //   // this.AddToFav(index, 'test');
 
  //   }else{
      
      
  if((localStorage.getItem('isLoggedin')=='true')){

    this.AddToFav(stakeHolderId,index, 'test');
 
    }
      this.overlayService.setOverlayTemplates({
        body,
        footer,
        header,
        panelClass: "overlay-content-width-lg"
      });
  
      // Let app.component handle actually displaying the overlay
      document.body.style.overflow = 'hidden'; // Optional: prevent scroll
      const appRoot = document.querySelector('app-root') as any;
      if (appRoot && appRoot.component) {
        appRoot.component.openSideOverlay(); // If manually bootstrapped
      } else {
        // fallback via service if needed
      }
        // openSideOverlay(): void {
      const content = ``;
      this.appComponent.openSideOverlay();
//      }
}
 AddToFav(stakeHolderId:any,id:any, Projname:any) {
    try {
      let payLoad: any = {};
      payLoad={
        // id:"",
         stakeHolderId:id,
        projectName: Projname,
  stakeHolderIds: [id]}

      const request: RequestPayLoadFormat = {
        api: 'ADD_TO_FAVORITES',
        method: 'post',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false,
        requiresAuth: true // Set to true if authentication is required
      };

      this.http.API_REQUEST(request).subscribe((response: any) => {
        if (response) {
          console.log(response)
          this.categorygroupedDetails = response.groupedResponse;
          console.log(this.categorygroupedDetails);
          this.categoryListService.setCategory(this.categorygroupedDetails);
          
          this.categoryFullList.forEach((category:any) => {
            let id=null
            // Find the matching object in categorygroupedDetails
            const group = this.categorygroupedDetails.find(group => {
              const groupName = Object.keys(group)[0]; // Extract the key (name)
              
              id=group[groupName][0]['stakeHolderTypeId'];
              return groupName === category.def; // Check if name matches
            });
          
            // Only push to sortedList if a match was found
            let val:any=(Object.values(group))[0]
            if (val.length>0) {
category.id=id; 
              this.sortedCategory.push(group);
            }
          });
          
          console.log(this.sortedCategory);
        } 
      })
    } catch (error) { console.error(error) }
  }
  }

