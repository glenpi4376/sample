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
  selector: 'app-view-all-review',
  standalone: true,
  imports: [],
  templateUrl: './view-all-review.component.html',
  styleUrl: './view-all-review.component.scss'
})
export class ViewAllReviewComponent {
  protfolioData: data = new data();
  categoryid:any;
rawUrl:any;
prevPageno=1
baseurl:any;
stakeholderId:any;
stakeholderName:any;
  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    public appComponent: AppComponent,
    private http: CommonServiceLayerService,
){}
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

      
      this.protfolioData.cardTitle = response.cardTitle;
      this.protfolioData.tagLine = response.protfolioInfo.tagLine;
      this.protfolioData.avgResponseTime=response.avgResponseTime;
      this.protfolioData.taglineDescription = response.protfolioInfo.description;
      this.protfolioData.bannerImage1 = response.protfolioInfo.bannerImage1Url;
      this.protfolioData.bannerImage2 = response.protfolioInfo.bannerImage2Url;
      this.protfolioData.avgresponsetime = response.avgresponsetime;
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
      
      
      
      this.protfolioData.projects=response.projects;
      
 
    }
      });
    } catch (error: any) {
      console.error(error);
    }
    }
}
