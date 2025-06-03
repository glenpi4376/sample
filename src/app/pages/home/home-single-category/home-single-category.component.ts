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
import { ReactiveFormsModule, FormGroup, FormBuilder, FormArray, Validators } from '@angular/forms';
interface AppliedFilter {
  filterCategory: string;
  filterId: string;
  label: string;
}
@Component({
  selector: 'app-home-single-category',
  standalone: true,
  imports: [IwButtonComponent,CommonModule,FilterComponent,ReactiveFormsModule],
  templateUrl: './home-single-category.component.html',
  styleUrl: './home-single-category.component.scss'
})
export class HomeSingleCategoryComponent {
 pinCodeLength=6;

    appliedFilters: AppliedFilter[] = [];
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
) {
  
}  
isModalVisible = false;
 getFilterLabel(category: string, id: string): string {
    switch (category) {
      case 'filter-project-type':
        return  `${id}`;
      case 'filter-style':
        return id.charAt(0).toUpperCase() + id.slice(1);
      case 'filter-ratings':
        
        this.removeFilter({ filterCategory: 'filter-ratings', filterId: id, label: '' });
        return `${id} star`;
      case 'filter-budget':
        switch (id) {
          case '15to20': return '15-20 Lakhs';
          case '21to25': return '21-25 Lakhs';
          case '26to30': return '26-30 Lakhs';
          case '31to35': return '31-35 Lakhs';
          case '36to40': return '36-40 Lakhs';
          case '41to45': return '41-45 Lakhs';
          case '46to50': return '46-50 Lakhs';
          case '50andabove': return '50+ Lakhs';
        }
        return id;
      case 'filter-experience':
        return id.replace('to', '-') + ' years';
      case 'zipCode':
        this.removeFilter({ filterCategory: 'zipCode', filterId: id, label: '' });
        return `Pin Code: ${id}`;
      default:
        return id;
    }
  }

  addFilter(category: string, id: string): void {
    const exists = this.appliedFilters.some(f => f.filterCategory === category && f.filterId === id);
    if (exists) return;

    const label = this.getFilterLabel(category, id);
    this.appliedFilters.push({ filterCategory: category, filterId: id, label });
  }

  removeFilter(filter: AppliedFilter): void {
    
    this.appliedFilters = this.appliedFilters.filter(
      f => !(f.filterCategory === filter.filterCategory && f.filterId === filter.filterId)
    );
  }
onfilterClick(){
  this.isfiltervisible=!this.isfiltervisible
}
toggleModal() {
  this.isModalVisible = !this.isModalVisible;
}
setPinCodeValidator(): void {
  const pinControl = this.filterForm.get('pinCode');

  const optionalExactDigitPattern = new RegExp(`^\\d{${this.pinCodeLength}}$`);

  pinControl?.setValidators([
    Validators.pattern(optionalExactDigitPattern) // No required
  ]);
  pinControl?.updateValueAndValidity();
}


  ngOnInit(): void {
    this.filterForm = this.fb.group({
      pinCode: [''],
      projectTypes: this.fb.array([]),
      ratings: [null],
    });
    this.setPinCodeValidator();
   
    this.activatedRoute.queryParams.subscribe(params => {
      
      this.categoryName = params['name'];
      this.categoryId = params['id'];

      if(this.categoryId!==null){
        this.getCategoryList()
      }
    });
  }

  onCheckboxChange(event: any, formArrayName: string) {
    const checkArray = this.filterForm.get(formArrayName) as FormArray;
    const value = event.target.value;
    
    if (formArrayName === 'projectTypes') {
      // For project types, implement single select behavior
      if (event.target.checked) {
        // Clear existing selections
        while (checkArray.length) {
          checkArray.removeAt(0);
        }
        // Add the new selection
        checkArray.push(this.fb.control(value));
      } else {
        // If unchecking, remove the value
        const index = checkArray.value.indexOf(value);
        if (index !== -1) {
          checkArray.removeAt(index);
        }
      }
    } else {
      // For other checkboxes, maintain existing multi-select behavior
      if (event.target.checked) {
        if (!checkArray.value.includes(value)) {
          checkArray.push(this.fb.control(value));
        }
      } else {
        const index = checkArray.value.indexOf(value);
        if (index !== -1) {
          checkArray.removeAt(index);
        }
      }
    }
  }

  setRating(rating: number): void {
    const currentRating = this.filterForm.get('ratings')?.value;
    // Deselect if the same checkbox is clicked again
    this.filterForm.get('ratings')?.setValue(currentRating === rating ? null : rating);
  }

  onFilterClear() {
    this.filterForm.reset();
    this.filterForm.get('ratings')?.patchValue(null);
    const projectTypesArray = this.filterForm.get('projectTypes') as FormArray;
    while (projectTypesArray.length) {
      projectTypesArray.removeAt(0);
    }
    this.filterForm.get('pinCode')?.patchValue('');
    
    this.appliedFilters = []; // Clear existing filters
    this.stakeholderCards.items = []; // Clear the existing items
    this.continuationToken = null; // Reset the continuation token
    this.totalcount = 0;
    this.getCategoryList();
    this.closeAllSidebars();
    this.isfiltervisible = false;
  }

  onFilter() {
    this.totalcount = 0;
    this.appliedFilters = []; // Clear existing filters
    
    if (this.filterForm.value?.projectTypes?.length > 0) {
      this.filterForm.value.projectTypes.forEach((id: string) => {
        this.addFilter('filter-project-type', id);
      });
    }
    if (this.filterForm.value?.ratings) {
      if(this.filterForm.value?.ratings > 0) {
        this.addFilter('filter-ratings', this.filterForm.value?.ratings);
      }
    }
    const pinCodeControl = this.filterForm.get('pinCode');
    if (pinCodeControl?.value != '') {
      this.addFilter('zipCode', pinCodeControl?.value);
    }

    console.log('Submitted Filters:', this.filterForm.value);
    this.stakeholderCards.items = []; // Clear the existing items
    this.continuationToken = null; // Reset the continuation token
    this.getCategoryList();
    this.closeAllSidebars();
    this.isfiltervisible = false;
    
    // Close the side overlay
    this.appComponent.closeSideOverlay();
  }

  closeAllSidebars() {
    // implement sidebar close logic
  }
  getCategoryList() {
    try {
      let payLoad: any = {};
      let budget = [];
      let experience = [];
      let style = [];
      
      let projectType = this.filterForm.value?.projectTypes || [];
      let rating = this.filterForm.value?.ratings > 0 ? [this.filterForm.value?.ratings] : [];
      let zipCode = (this.filterForm.value?.pinCode)?.toString();

      payLoad = {
        StakeHolderTypeId: this.categoryId,
        budget: [],
        zipCode: zipCode,
        experience: [],
        style: [],
        projectType: projectType,
        rating: rating,
        continuationToken: this.continuationToken
      }

      const request: RequestPayLoadFormat = {
        api: 'GET_DASHBOARD_FILTER',
        method: 'post',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false,
        requiresAuth: false // Set to true if authentication is required
      };

      this.http.API_REQUEST(request).subscribe((response: any) => {
        if (response && Array.isArray(response.items)) {
          const existingIds = new Set(this.stakeholderCards.items.map((item:any) => item.id));

          response.items.forEach((item: any) => {
            if (!existingIds.has(item.id)) {
              this.stakeholderCards.items.push(item);
            }
          });
          this.totalcount = this.totalcount + response.items.length;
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
gotToPortfolio(categoryid:any){
  
    this.router.navigate(['/home/portfolio'], { 
      queryParams: { 
        id: categoryid,
        categoryName: this.categoryName ,
        categoryId: this.categoryId,
        page:2
      }
    });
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
