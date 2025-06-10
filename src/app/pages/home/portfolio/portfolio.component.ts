import { Component, OnInit, AfterViewInit, ViewChildren, ElementRef, QueryList, ViewChild, TemplateRef } from '@angular/core';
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
rating5!:any;
rating4!:any;
rating3!:any;
rating2!:any;
rating1!:any;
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
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, NgbModule],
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
prevPageno=1
baseurl:any;
stakeholderId:any;
stakeholderName:any;
  showreelSafeUrl!: SafeResourceUrl;
  outerSwiperInstance: Swiper | null = null;
  protfolioData: data = new data();
  innerSwiperInstances: Swiper[] = [];
  reviewSwiperInstances: Swiper[] = [];
  bannerImage1:any=""
  bannerImage2:any=""
  redditUrl:any;
  facebookUrl:any;
  twitterUrl:any;
  instagramUrl:any;
  emailUrl:any;
  whatsappUrl:any;
  title = 'Check this out!';

showreellink:any;
currentUrl:any;
cardTitle:any = '';
tagLine:any = '';
taglineDescription:any = '';
avgresponsetime:any = '';
starRating:any = '';
  private modalRef: NgbModalRef | null = null;
  accordionDropdownUrl: string = '';
  arrowDownUrl: string = '';
  checkboxUncheckedUrl: string = '';
  checkboxCheckedUrl: string = '';
  closeBtnUrl: string = '';
  chevronCircleDownUrl: string = '';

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

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    public appComponent: AppComponent,
    private http: CommonServiceLayerService,
    private sanitizer: DomSanitizer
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
  // Update Open Graph meta tags
  this.updateOpenGraphMetaTags();
  
  // Initialize Facebook SDK
  this.initializeFacebookSDK();
  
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

shareOnFacebook() {
  // Get the current URL and ensure it's properly formatted
  let fullUrl = window.location.href;
  
  // Remove any trailing slashes
  fullUrl = fullUrl.replace(/\/$/, '');
  
  // Ensure the URL is properly encoded
  const encodedUrl = encodeURIComponent(fullUrl);
  
  // Create the Facebook share URL with proper encoding
  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  
  // Open in a popup window
  const width = 626;
  const height = 436;
  const left = (window.innerWidth - width) / 2;
  const top = (window.innerHeight - height) / 2;
  
  // Log the URL for debugging
  console.log('Sharing URL:', fullUrl);
  console.log('Encoded URL:', encodedUrl);
  console.log('Facebook Share URL:', facebookShareUrl);
  
  window.open(
    facebookShareUrl,
    'facebook-share-dialog',
    `width=${width},height=${height},top=${top},left=${left},toolbar=0,status=0,scrollbars=1`
  );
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
  this.protfolioData.starRatingPercentage = response.starRatingPercentage+'%'; // Assuming star rating is out of 5
  this.protfolioData.whyChooseUs=response.protfolioInfo.uniqueSellingPropositions;
  this.protfolioData.servicesOffered=response.protfolioInfo.servicesOffered;
  this.protfolioData.processandapproach=response.protfolioInfo.processAndApproaches;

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

  openModal(content: any) {
    this.appComponent.openModal(this.portfolioShareModal);
  }

  closeModal() {
    this.appComponent.closeModal();
  }

  shareViaEmail() {
    const fullUrl = window.location.href;
    const title = 'Check this out!';
    const subject = encodeURIComponent(title);
    const body = encodeURIComponent(`Check out this link: ${fullUrl}`);
    const mailtoUrl = `mailto:?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;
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
    const fullUrl = window.location.href;
    const title = encodeURIComponent('Check this out!');
    const twitterShareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(fullUrl)}&text=${title}`;
    window.open(twitterShareUrl, 'twitter-share-dialog', 'width=626,height=436');
  }

  shareOnWhatsApp() {
    const fullUrl = window.location.href;
    const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(fullUrl)}`;
    window.open(whatsappShareUrl, 'whatsapp-share-dialog', 'width=626,height=436');
  }

  copyShareLink() {
    const shareLinkInput = document.querySelector('.portfolio-share-link') as HTMLInputElement;
    if (shareLinkInput) {
      const textToCopy = shareLinkInput.value;
      navigator.clipboard.writeText(textToCopy)
        .then(() => {
          const copyBtn = document.querySelector('.portfolio-link-copy-btn') as HTMLButtonElement;
          if (copyBtn) {
            copyBtn.textContent = 'Copied!';
            setTimeout(() => {
              copyBtn.textContent = 'Copy';
            }, 2000);
          }
        })
        .catch(err => {
          console.error('Failed to copy text: ', err);
          // Fallback to older method if Clipboard API fails
          shareLinkInput.select();
          document.execCommand('copy');
          const copyBtn = document.querySelector('.portfolio-link-copy-btn') as HTMLButtonElement;
          if (copyBtn) {
            copyBtn.textContent = 'Copied!';
            setTimeout(() => {
              copyBtn.textContent = 'Copy';
            }, 2000);
          }
        });
    }
  }

  shareOnLinkedIn() {
    const fullUrl = window.location.href;
    const title = this.protfolioData.cardTitle || 'Check this out!';
    const summary = this.protfolioData.taglineDescription || 'I found this interesting content and wanted to share it with you.';
    const source = 'Inweaver';
    
    // Construct LinkedIn sharing URL with all parameters
    const linkedinShareUrl = `https://www.linkedin.com/sharing/share-offsite/?mini=true&url=${encodeURIComponent(fullUrl)}&title=${encodeURIComponent(title)}&summary=${encodeURIComponent(summary)}&source=${encodeURIComponent(source)}`;
    
    // Open in a popup window
    const width = 626;
    const height = 436;
    const left = (window.innerWidth - width) / 2;
    const top = (window.innerHeight - height) / 2;
    
    window.open(
      linkedinShareUrl,
      'linkedin-share-dialog',
      `width=${width},height=${height},top=${top},left=${left},toolbar=0,status=0,scrollbars=1`
    );
  }

  shareOnInstagram() {
    const fullUrl = window.location.href;
    const title = this.protfolioData.cardTitle || 'Check this out!';
    const description = this.protfolioData.taglineDescription || '';
    
    // Create a modal for Instagram sharing options
    const modal = document.createElement('div');
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.8);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
    `;

    // Create the content container
    const contentContainer = document.createElement('div');
    contentContainer.style.cssText = `
      background-color: white;
      padding: 20px;
      border-radius: 8px;
      width: 90%;
      max-width: 400px;
      text-align: center;
    `;

    // Create the sharing options
    const optionsContainer = document.createElement('div');
    optionsContainer.style.cssText = `
      display: flex;
      flex-direction: column;
      gap: 15px;
      margin-bottom: 20px;
    `;

    // Create DM Share button
    const dmButton = document.createElement('button');
    dmButton.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: center; gap: 10px;">
        <img src="assets/images/portfolio-page/instagram.svg" alt="Instagram" style="width: 24px; height: 24px;">
        <span>Share via Instagram DM</span>
      </div>
    `;
    dmButton.style.cssText = `
      background-color: #0095f6;
      color: white;
      border: none;
      padding: 12px;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      width: 100%;
      text-align: left;
    `;
    dmButton.onclick = () => {
      // Create the message content
      const message = `Check out this portfolio on Inweaver!\n\n${title}\n\n${description}\n\n${fullUrl}`;
      
      // Copy to clipboard
      navigator.clipboard.writeText(message).then(() => {
        // Open Instagram in a new tab
        window.open('https://www.instagram.com/direct/inbox/', '_blank');
        
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.style.cssText = `
          position: fixed;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          background-color: #28a745;
          color: white;
          padding: 12px 24px;
          border-radius: 4px;
          z-index: 10000;
          font-size: 14px;
          box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        `;
        successMsg.textContent = 'Message copied! Open Instagram and paste in your DM';
        document.body.appendChild(successMsg);
        
        setTimeout(() => {
          successMsg.style.opacity = '0';
          successMsg.style.transition = 'opacity 0.3s ease-in-out';
          setTimeout(() => {
            document.body.removeChild(successMsg);
          }, 300);
        }, 3000);
      }).catch(err => {
        console.error('Failed to copy text: ', err);
        alert('Failed to copy message. Please try again.');
      });
    };

    // Create Story Share button
    const storyButton = document.createElement('button');
    storyButton.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: center; gap: 10px;">
        <img src="assets/images/portfolio-page/instagram.svg" alt="Instagram" style="width: 24px; height: 24px;">
        <span>Share via Instagram DM</span>
      </div>
    `;
    storyButton.style.cssText = `
      background-color: #833AB4;
      color: white;
      border: none;
      padding: 12px;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      width: 100%;
      text-align: left;
    `;
    storyButton.onclick = () => {
      // Create a formatted message
      const message = `Check out this portfolio on Inweaver!\n\n${title}\n\n${description}\n\n${fullUrl}`;
      
      // Copy the message to clipboard
      navigator.clipboard.writeText(message).then(() => {
        // Try to open Instagram app first
        window.location.href = 'instagram://';
        
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.style.cssText = `
          position: fixed;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          background-color: #28a745;
          color: white;
          padding: 12px 24px;
          border-radius: 4px;
          z-index: 10000;
          font-size: 14px;
          box-shadow: 0 2px 5px rgba(0,0,0,0.2);
          max-width: 90%;
          text-align: center;
        `;
        successMsg.textContent = 'Message copied! Open Instagram and paste in your DM';
        document.body.appendChild(successMsg);
        
        // If Instagram app doesn't open within 2 seconds, open web version
        setTimeout(() => {
          window.open('https://www.instagram.com/direct/inbox/', '_blank');
        }, 2000);
        
        // Remove success message after 3 seconds
        setTimeout(() => {
          successMsg.style.opacity = '0';
          successMsg.style.transition = 'opacity 0.3s ease-in-out';
          setTimeout(() => {
            document.body.removeChild(successMsg);
          }, 300);
        }, 3000);
      }).catch(err => {
        console.error('Failed to copy text: ', err);
        alert('Failed to copy message. Please try again.');
      });
    };

    // Create Close button
    const closeButton = document.createElement('button');
    closeButton.textContent = 'Close';
    closeButton.style.cssText = `
      background-color: #666;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      width: 100%;
    `;
    closeButton.onclick = () => {
      document.body.removeChild(modal);
    };

    // Add buttons to options container
    optionsContainer.appendChild(dmButton);
    optionsContainer.appendChild(storyButton);
    
    // Add content to modal
    contentContainer.appendChild(optionsContainer);
    contentContainer.appendChild(closeButton);
    modal.appendChild(contentContainer);
    document.body.appendChild(modal);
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
}
