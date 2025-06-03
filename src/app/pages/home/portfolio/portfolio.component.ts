import { Component, OnInit, AfterViewInit, ViewChildren, ElementRef, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import Swiper from 'swiper';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Navigation, Pagination, EffectFade } from 'swiper/modules'
import { AppComponent } from '../../../app.component';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonServiceLayerService } from '../../../../services/common-service-layer.service';
import { Config } from '../../../../../src/app/pages/admin/config/config';  
export class RequestPayLoadFormat{
  api!: string;
  payLoad?:object;
  method!: 'post' | 'get' | 'postFile';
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
taglineDescription!: string;
avgresponsetime!: string;
starRating!: number;
  featuredProjects!: any[];
  whyChooseUs!: any[];
  reviews!: any[];
processandapproach!: any[];
servicesOffered!: any[];
  avgResponseTime!: number;
  projects!: any[];
}
@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss']
})
export class PortfolioComponent implements OnInit, AfterViewInit {
  @ViewChildren('outerSwiper') outerSwipers!: QueryList<ElementRef>;
  @ViewChildren('innerSwiper') innerSwipers!: QueryList<ElementRef>;
  @ViewChildren('reviewSwiper') reviewSwipers!: QueryList<ElementRef>;
categoryid:any;
rawUrl:any;
prevPageno=1
stakeholderId:any;
stakeholderName:any;
  showreelSafeUrl!: SafeResourceUrl;
  outerSwiperInstance: Swiper | null = null;
  protfolioData: data = new data();
  innerSwiperInstances: Swiper[] = [];
  reviewSwiperInstances: Swiper[] = [];
  bannerImage1:any=""
  bannerImage2:any=""
showreellink:any;
cardTitle:any = '';
tagLine:any = '';
taglineDescription:any = '';
avgresponsetime:any = '';
starRating:any = '';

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
  constructor(private router: Router,
    private activatedRoute: ActivatedRoute,
    private appComponent: AppComponent, // Replace 'any' with the actual type of appComponent if known
    private http: CommonServiceLayerService,
    private sanitizer: DomSanitizer
    
) {
  
}  

  ngOnInit(): void {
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

    // Load Swiper scripts
    this.loadSwiperScripts();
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
     requiresAuth: false // Set to true if authentication is required
  };

  this.http.API_REQUEST(request).subscribe((response: any) => {
  
  console.log(response)


  
  if(response ){
    
    this.rawUrl = response.protfolioInfo.showreelURL;
    // Convert YouTube URL to embed format if it's a YouTube URL
    if (this.rawUrl && this.rawUrl.includes('youtube.com')) {
      const videoId = this.rawUrl.split('v=')[1]?.split('&')[0];
      if (videoId) {
        this.rawUrl = `https://www.youtube.com/embed/${videoId}`;
      }
    }
    this.showreelSafeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.rawUrl);
    this.protfolioData.cardTitle = response.cardTitle;
    this.protfolioData.tagLine = response.protfolioInfo.tagLine;
    this.protfolioData.avgResponseTime=response.avgResponseTime;
    this.protfolioData.taglineDescription = response.protfolioInfo.description;
    this.protfolioData.bannerImage1 = response.protfolioInfo.bannerImage1Url;
    this.protfolioData.bannerImage2 = response.protfolioInfo.bannerImage2Url;
    this.protfolioData.avgresponsetime = response.avgresponsetime;
    this.protfolioData.showreellink=this.showreelSafeUrl
    this.protfolioData.starRating = response.starRating;
    this.protfolioData.whyChooseUs=response.protfolioInfo.uniqueSellingPropositions;
    this.protfolioData.servicesOffered=response.protfolioInfo.servicesOffered;
    this.protfolioData.processandapproach=response.protfolioInfo.processAndApproaches;
    
    this.protfolioData.projects=response.projects;
  }
    });
  } catch (error: any) {
    console.error(error);
  }
}

ngAfterViewInit(): void {
  // Initialize swipers after view is ready
  setTimeout(() => {
      this.initializeOuterSwiper();
      this.initializeInnerSwipers();
      this.initializeReviewSwiper();
    }, 100);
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
    else{
      this.router.navigate(['/home/single-category'], {
        queryParams: {
          name:this.stakeholderName,
          id: this.stakeholderId
        }
 

})
    }}
    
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
}
