import { Component, ViewChild, ViewChildren, ElementRef, TemplateRef, QueryList, ChangeDetectorRef } from '@angular/core';
import Swiper from 'swiper';
import { ActivatedRoute, Router } from '@angular/router';
import { IwButtonComponent } from '../../../components/iw-button/iw-button.component';
import { CategoryServiceService } from '../../../services/categoryService/category-service.service';
import { CommonModule } from '@angular/common';
import { Detail } from '../../../interface';// Corrected the path
import { AppComponent } from '../../../app.component'; // Adjust the path as needed
import { TestComponent } from '../../../test/test.component';
import { FilterComponent } from '../../../components/filter/filter.component';
//import { CommonServiceLayerService } from '../../../../services/common-service-layer.service';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';
import { ReactiveFormsModule, FormGroup, FormBuilder } from '@angular/forms';
@Component({
  selector: 'app-home-single-category',
  standalone: true,
  imports: [IwButtonComponent,CommonModule,FilterComponent,ReactiveFormsModule],
  templateUrl: './home-single-category.component.html',
  styleUrl: './home-single-category.component.scss'
})
export class HomeSingleCategoryComponent {
  isfiltervisible=false;
  swiperInstances: Swiper[] = [];
  totalcount=0
    filterForm!: FormGroup;
  categoryName:any=''
  categoryId:any;
  continuationToken=null;
  categoryList:any;
  @ViewChildren('swiperRef') swiperElements!: QueryList<ElementRef>;
   stakeholderCards: any = { items: [] }
  @ViewChild(TestComponent) rightModal!: TestComponent;
 constructor(private router: Router,
    private activatedRoute: ActivatedRoute,
    private categoryListService: CategoryServiceService,
    private overlayService: CommonServiceLayerService ,
    private appComponent: AppComponent, // Replace 'any' with the actual type of appComponent if known
    private http: CommonServiceLayerService,
     private cdr: ChangeDetectorRef,
     private fb: FormBuilder
) {}  
isModalVisible = false;
onfilterClick(){
  this.isfiltervisible=!this.isfiltervisible
}
toggleModal() {
  this.isModalVisible = !this.isModalVisible;
}
  ngOnInit(): void {
    
      this.activatedRoute.queryParams.subscribe(params => {
   this.categoryName = params['name'];
   this.categoryId = params['id'];

 
    if(this.categoryId!==null){

  this.getCategoryList()
    }
        this.filterForm = this.fb.group({
      pinCode: [''],
      projectTypes: this.fb.array([]), // For checkboxes
      ratings: this.fb.array([]),
    });

  });


  }
  getCategoryList() {
  try {
      let payLoad: any = {};
     // payLoad={cityDetails:{id:"f72bad7b-7568-4f4d-a225-f97827e8ab71"}}
      let budget =[];
      let zipCode='';
      let experience = [];
      let style = [];
      let projectType = [];
      let rating = 0;

  payLoad={
     StakeHolderTypeId: this.categoryId,
    // contractorId: "9d221e4b-724a-46cc-96e9-0f7d28a5e3d2",
  budget: [
    
  ],
  zipCode: "",
  experience: [
    
  ],
  style: [
   
  ],
  projectType: [
  
  ],
  rating: 0,
  continuationToken:this.continuationToken
}

      const request: RequestPayLoadFormat = {
        api: 'GET_DASHBOARD_FILTER',
        method: 'post',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false
      };

   this.http.API_REQUEST(request).subscribe((response: any) => {
  if (response && Array.isArray(response.items)) {
    const existingIds = new Set(this.stakeholderCards.items.map((item:any) => item.id));

    response.items.forEach((item: any) => {
      if (!existingIds.has(item.id)) {
        this.stakeholderCards.items.push(item);
      }
      
    });
this.totalcount=this.totalcount+response.items.length
    this.continuationToken = response.continuationToken;
  }
});

    } catch (error) { console.error(error) }
 
  }

  trackById(index: number, item: any): any {
  return item.id; // or any unique key like item.code or item.slug
}

 openSideOverlay(body: TemplateRef<any>, footer: TemplateRef<any>,header:String,index:any): void {

  if(!(localStorage.getItem('isloggedIn')=='true')){

    this.overlayService.setOverlayTemplates({
      body,
      footer,
      header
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
  // }
    }else{
      //api call
     // this.router.navigate(['/home/portfolio'], { queryParams: { category: this.categorySelected } });
    }
}
 loginClick(){
    this.router.navigate(['/mobile-signin/signin']);
  }
 goToHome() {
   this.router.navigate(['/home/all-category']);
  }
  goToLogin(){

    this.router.navigate(['mobile-signin/signin']);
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

closeModal(){}
  getStarRating(percentage: number): (string)[] {
    const starRating = (percentage / 100) * 5; // Convert percentage to 5-star scale
    const integerPart = Math.floor(starRating); // Full stars
    const fractionPart = starRating % 1; // Fractional part for half star

    const result = [];

    // Push full stars
    for (let i = 1; i <= integerPart; i++) {
      result.push('full'); // Full star
    }

    // Push half star if fractionPart >= 0.5
    if (fractionPart >= 0.5) {
      result.push('half');
    }

    // Push remaining empty stars to make 5 stars total
    while (result.length < 5) {
      result.push('empty');
    }
    return result;
  }
  OnBackClick(){
    this.router.navigate(['/home/all-category']);
  }
  
}
