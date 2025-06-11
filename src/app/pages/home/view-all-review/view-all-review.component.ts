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

export class data {
  bannerImage1!: string;
  bannerImage2!: string;
  showreellink!: any;
  cardTitle!: string;
  tagLine!: string;
  taglineDescription!: string;
  avgresponsetime!: string;
  starRating!: number;
  rating5!: any;
  rating4!: any;
  rating3!: any;
  rating2!: any;
  rating1!: any;
  featuredProjects!: any[];
  whyChooseUs!: any[];
  reviews!: any[];
  processandapproach!: any[];
  servicesOffered!: any[];
  avgResponseTime!: number;
  projects!: any[];
  starRatingPercentage!: string;
}

@Component({
  selector: 'app-view-all-review',
  standalone: true,
  imports: [CommonModule, NgbModule],
  templateUrl: './view-all-review.component.html',
  styleUrl: './view-all-review.component.scss'
})
export class ViewAllReviewComponent implements OnInit, AfterViewInit {
  portfolioData: data = new data();
  categoryid: any;
  rawUrl: any;
  prevPageno = 1;
  baseurl: any;
  stakeholderId: any;
  stakeholderName: any;
  currentPage: number = 1;
  reviewsPerPage: number = 2;
  totalPages: number = 1;
  @ViewChildren('reviewDescription') reviewDescriptions!: QueryList<ElementRef>;
  pageNumbers: number[] = [];

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    public appComponent: AppComponent,
    private http: CommonServiceLayerService,
  ) {
    this.baseurl = Config.BASE_POINT_JSON;
    // Initialize portfolioData with empty arrays
    this.portfolioData.reviews = [];
  }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe(params => {
      this.categoryid = params['id'];
      this.prevPageno = params['page'];
      this.stakeholderName = params['categoryName'];
      this.stakeholderId = params['categoryId'];
      this.getPortfolio(this.categoryid);
    });
  }

  ngAfterViewInit(): void {
    this.setupReviewDescriptions();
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
        }
      });
    } catch (error: any) {
      console.error(error);
      this.portfolioData.reviews = [];
      this.setupPagination();
    }
  }
}
