import { Component, ViewChild, TemplateRef } from '@angular/core';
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

@Component({
  selector: 'app-home-single-category',
  standalone: true,
  imports: [IwButtonComponent,CommonModule,FilterComponent],
  templateUrl: './home-single-category.component.html',
  styleUrl: './home-single-category.component.scss'
})
export class HomeSingleCategoryComponent {
  isfiltervisible=false;
  category:any;
  categoryList:any;
  @ViewChild(TestComponent) rightModal!: TestComponent;
 constructor(private router: Router,
    private activatedRoute: ActivatedRoute,
    private categoryListService: CategoryServiceService,
    private overlayService: CommonServiceLayerService ,
    private appComponent: AppComponent, // Replace 'any' with the actual type of appComponent if known
    private http: CommonServiceLayerService
) {}  
isModalVisible = false;
onfilterClick(){
  this.isfiltervisible=!this.isfiltervisible
}
toggleModal() {
  this.isModalVisible = !this.isModalVisible;
}
  ngOnInit(): void {
  this.category = this.activatedRoute.snapshot.paramMap.get('category') ;
  console.log(this.category)
  this.getCategoryList()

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

  payLoad={contractorId: "9d221e4b-724a-46cc-96e9-0f7d28a5e3d2",
  budget: [
    
  ],
  zipCode: "",
  experience: [
    
  ],
  style: [
   
  ],
  projectType: [
  
  ],
  rating: 0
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
        if (response) {
          console.log(response)
        
        } 
      })
    } catch (error) { console.error(error) }
 
  }
 openSideOverlay(body: TemplateRef<any>, footer: TemplateRef<any>,header:string): void {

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
 goToHome() {
   this.router.navigate(['/home/all-category']);
  }
  goToLogin(){

    this.router.navigate(['mobile-signin/signin']);
  }
  ngAfterViewInit(): void {
    setTimeout(() => {
      const swipers = document.querySelectorAll('.mySwiper');
  
      swipers.forEach((swiperEl) => {
        const paginationEl = swiperEl.querySelector('.swiper-pagination');
        const nextEl = swiperEl.querySelector('.swiper-button-next');
        const prevEl = swiperEl.querySelector('.swiper-button-prev');
  
        new Swiper(swiperEl as HTMLElement, {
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
      });
    }, 300); // safer delay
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
