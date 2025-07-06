import { Component, OnInit, AfterViewInit, ViewChildren, ElementRef, QueryList, ViewChild, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Navigation, Pagination, EffectFade } from 'swiper/modules';
import { AppComponent } from '../../../app.component';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonServiceLayerService } from '../../../../services/common-service-layer.service';
import { Config } from '../../../../../src/app/pages/admin/config/config';
import { NgbModule, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

interface Review {
  title: string;
  rating: number;
  ratingValue: number;
  description: string;
}

export class RequestPayLoadFormat {
  api!: string;
  payLoad?: object;
  method!: 'post' | 'get' | 'postFile';
  loader?: boolean;
  type!: 'API' | 'JSON';
  paramVal?: string;
  hideErrorMessage?: boolean;
  options?: object;
  params?: object;
  formData?: any;
  loadURL?: any;
  requiresAuth: boolean = true;
}

export class PortfolioData {
  reviews: Review[] = [];
  rating1: number = 0;
  rating2: number = 0;
  rating3: number = 0;
  rating4: number = 0;
  rating5: number = 0;
  starRating: number = 0;
  starRatingPercentage: string = '';
  cardTitle: string = '';
  tagLine: string = '';
  avgResponseTime: string = '';
  taglineDescription: string = '';
  bannerImage1: string = '';
  bannerImage2: string = '';
  avgresponsetime: string = '';
  whyChooseUs: any[] = [];
  servicesOffered: any[] = [];
  featuredProjects: any[] = [];
  processandapproach: any[] = [];
  projects: any[] = [];
}

@Component({
  selector: 'app-view-all-review',
  standalone: true,
  imports: [CommonModule, NgbModule, ReactiveFormsModule],
  templateUrl: './view-all-review.component.html',
  styleUrl: './view-all-review.component.scss'
})
export class ViewAllReviewComponent implements OnInit, AfterViewInit {
  portfolioData: PortfolioData = new PortfolioData();
  id: any;
  rawUrl: any;
  page = 1;
  baseurl: any;
  categoryId: any;
  categoryName: any;
  currentPage: number = 1;
  reviewsPerPage: number = 2;
  totalPages: number = 1;
  filterForm: FormGroup;
  @ViewChildren('reviewDescription') reviewDescriptions!: QueryList<ElementRef>;
  pageNumbers: number[] = [];
  areas: string[] = ['Residential', 'Commercial', 'Industrial', 'Retail', 'Hospitality', 'Healthcare', 'Educational', 'Office'];
  filteredReviews: any[] = [];
  sortOption: string = 'ratingDesc';
  selectedRating: number | null = null;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    public appComponent: AppComponent,
    private http: CommonServiceLayerService,
    private commonService: CommonServiceLayerService ,
    private fb: FormBuilder
  ) {
    this.baseurl = Config.BASE_POINT_JSON;
    // Initialize portfolioData with empty arrays
    this.portfolioData.reviews = [];
    this.filterForm = this.fb.group({
      sort: [''],
      projectTypes: this.fb.array([]),
      ratings: [null],
    });
  }

  ngOnInit(): void {
    // Scroll to top of the page
    window.scrollTo(0, 0);
    
    this.activatedRoute.queryParams.subscribe(params => {
      this.id = params['id'];
      this.page = params['page'];
      this.categoryName = params['categoryName'];
      this.categoryId = params['categoryId'];
      this.getPortfolio(this.page);
    });
  }

  ngAfterViewInit(): void {
    this.setupReviewDescriptions();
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
  private setupReviewDescriptions(): void {
    this.reviewDescriptions.forEach(desc => {
      const text = desc.nativeElement.textContent || '';
      const words = text.trim().split(/\s+/);

    if (words.length > 40) {
        const shortText = words.slice(0, 40).join(' ') + '...';
        desc.nativeElement.textContent = shortText;

        const readMoreBtn = document.createElement('button');
        readMoreBtn.className = 'fs-20-16 fw-normal bg-transparent border-0 px-0 mt-4 review-read-more-btn';
        readMoreBtn.style.color = 'rgba(210, 90, 64, 1)';
        readMoreBtn.textContent = 'Read More';

        desc.nativeElement.parentNode?.appendChild(readMoreBtn);

        let expanded = false;
        readMoreBtn.addEventListener('click', () => {
            if (!expanded) {
            desc.nativeElement.textContent = text;
                readMoreBtn.textContent = 'Read Less';
            } else {
            desc.nativeElement.textContent = shortText;
                readMoreBtn.textContent = 'Read More';
          }
          expanded = !expanded;
        });
      }
    });
  }

  setupPagination() {
    if (Array.isArray(this.portfolioData.reviews)) {
      this.totalPages = Math.max(1, Math.ceil(this.portfolioData.reviews.length / this.reviewsPerPage));
      this.pageNumbers = Array.from({length: this.totalPages}, (_, i) => i + 1);
    } else {
      this.totalPages = 1;
      this.pageNumbers = [1];
    }
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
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
        requiresAuth: false
    };
    
    this.http.API_REQUEST(request).subscribe((response: any) => {
        if(response){
          console.log('API Response:', response);
          this.rawUrl = response.protfolioInfo.showreelURL;
          // Convert YouTube URL to embed format if it's a YouTube URL
          if (this.rawUrl && this.rawUrl.includes('youtube.com')) {
            const videoId = this.rawUrl.split('v=')[1]?.split('&')[0];
            if (videoId) {
              this.rawUrl = `https://www.youtube.com/embed/${videoId}`;
            }
          }
          this.portfolioData.cardTitle = response.cardTitle;
          this.portfolioData.tagLine = response.protfolioInfo.tagLine;
          this.portfolioData.avgResponseTime=response.avgResponseTime;
          this.portfolioData.taglineDescription = response.protfolioInfo.description;
          this.portfolioData.bannerImage1 = response.protfolioInfo.bannerImage1Url;
          this.portfolioData.bannerImage2 = response.protfolioInfo.bannerImage2Url;
          this.portfolioData.avgresponsetime = response.avgresponsetime;
          this.portfolioData.starRating = response.starRating;
          this.portfolioData.starRatingPercentage = response.starRatingPercentage+'%';
          this.portfolioData.whyChooseUs=response.protfolioInfo.uniqueSellingPropositions;
          this.portfolioData.servicesOffered=response.protfolioInfo.servicesOffered;
          this.portfolioData.processandapproach=response.protfolioInfo.processAndApproaches;
        
          this.portfolioData.rating1=response.ratingSummary['star_1']
          this.portfolioData.rating2=response.ratingSummary['star_2']
          this.portfolioData.rating3=response.ratingSummary['star_3']
          this.portfolioData.rating4=response.ratingSummary['star_4']
          this.portfolioData.rating5=response.ratingSummary['star_5']
          this.portfolioData.reviews = Array.isArray(response.ratings) ? response.ratings : [];
          console.log('Reviews after assignment:', this.portfolioData.reviews);
          
          this.portfolioData.projects=response.projects;
          
          this.setupPagination();
          if (this.portfolioData && this.portfolioData.reviews) {
            this.filteredReviews = [...this.portfolioData.reviews];
          }
    }
      });
    } catch (error: any) {
      console.error(error);
      this.portfolioData.reviews = [];
      this.setupPagination();
    }
  }
  gotoHome(){
    this.router.navigate(['/home/portfolio'], { 
      queryParams: { 
        id: this.id,
        categoryName: this.categoryName ,
        categoryId: this.categoryId,
        page:2
      }
    });
  }
  openSideOverlay(body: TemplateRef<any>, footer: TemplateRef<any>,header:String,index:any): void {

    if(!(localStorage.getItem('isloggedIn')=='true')){
  
      this.commonService.setOverlayTemplates({
        body,
        footer,
        header,
         panelClass: "overlay-content-width-sm"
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
  onFilterClear() {
    this.filterForm.reset();
    this.sortOption = 'ratingDesc';
    this.selectedRating = null;
    // Reset other filters as needed
    this.applyFiltersAndSort();
  }

  onFilter() {
    // this.totalcount = 0;
    // this.appliedFilters = []; // Clear existing filters
    
    // if (this.filterForm.value?.projectTypes?.length > 0) {
    //   this.filterForm.value.projectTypes.forEach((id: string) => {
    //     this.addFilter('filter-project-type', id);
    //   });
    // }
    // if (this.filterForm.value?.ratings) {
    //   if(this.filterForm.value?.ratings > 0) {
    //     this.addFilter('filter-ratings', this.filterForm.value?.ratings);
    //   }
    // }
    // const pinCodeControl = this.filterForm.get('pinCode');
    // if (pinCodeControl?.value != '') {
    //   this.addFilter('zipCode', pinCodeControl?.value);
    // }

    // console.log('Submitted Filters:', this.filterForm.value);
    // this.stakeholderCards.items = []; // Clear the existing items
    // this.continuationToken = null; // Reset the continuation token
    // this.getCategoryList();
    // this.closeAllSidebars();
    // this.isfiltervisible = false;
    
    // Close the side overlay
    this.appComponent.closeSideOverlay();
  }

  applyFiltersAndSort() {
    
    console.log(this.filterForm)
    let reviews = [...this.portfolioData.reviews];

    // Example filter: by rating
    if (this.selectedRating) {
      reviews = reviews.filter(r => r.ratingValue === this.selectedRating);
    }
    // Add other filters here (e.g., by project type)

    // Example sort
    switch (this.sortOption) {
      case 'ratingDesc':
        reviews.sort((a, b) => b.ratingValue - a.ratingValue);
        break;
      case 'ratingAsc':
        reviews.sort((a, b) => a.ratingValue - b.ratingValue);
        break;
      case 'titleAsc':
        reviews.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'titleDesc':
        reviews.sort((a, b) => b.title.localeCompare(a.title));
        break;
      // Add more sort options as needed
    }

    this.filteredReviews = reviews;
    }
}
