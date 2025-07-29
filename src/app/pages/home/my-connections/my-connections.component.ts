import { ChangeDetectorRef, Component, AfterViewInit, ElementRef, ViewChildren, QueryList, TemplateRef } from '@angular/core';
import { Router } from '@angular/router';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';
import { AppComponent } from '../../../app.component';
import { FormBuilder } from '@angular/forms';
import { FooterComponent } from '../../../components/footer/footer.component';
import Swiper from 'swiper';
import { CommonModule } from '@angular/common';
// @ts-ignore
Swiper.use([Swiper.Navigation, Swiper.Pagination]);
import { Config } from '../../admin/config/config';// Adjust path as needed
@Component({
  selector: 'app-my-connections',
  standalone: true,
  imports: [FooterComponent,CommonModule],
  templateUrl: './my-connections.component.html',
  styleUrl: './my-connections.component.scss'
})
export class MyConnectionsComponent implements AfterViewInit {
  @ViewChildren('swiperRef') swiperElements!: QueryList<ElementRef>;
  swiperInstances: Swiper[] = [];
  connectionList: any[]=[];
  isLoggedIn = localStorage.getItem('isLoggedin') === 'true';
    showAddFavSuccess=false;
      selectedProjectIds: string[] = [];
      existingProjAndCreatenew=false
isCardFav=false
    selectedFavId='';
       removeFavId:any=''
        removeFavConnectId:any=''
     showModal = false;
  constructor(
    private router: Router,
    private http: CommonServiceLayerService,
    private cdr: ChangeDetectorRef,
    private overlayService: CommonServiceLayerService,
    private appComponent: AppComponent,
    private fb: FormBuilder,
      private commonService: CommonServiceLayerService ,
  ){}
  ngOnInit(): void {
    this.getConnections()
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
  opendeleteFavModal(body: TemplateRef<any>, footer: TemplateRef<any>,header:String,connectid:any,id:any) {

    this.removeFavId=id;
    this.removeFavConnectId=connectid;
      this.commonService.setOverlayTemplates({
        body,
        footer,
        header
      });
      this.appComponent.openModal(this.appComponent.shareModal);
    }
  openSideOverlay(body: TemplateRef<any>, footer: TemplateRef<any>,header:String,index:any,stakeHolderId:any,isCardFav:any): void {
    this.selectedProjectIds = [];
    this.existingProjAndCreatenew=false
    this.isCardFav=isCardFav
    if(!isCardFav){
      this.selectedFavId=index;
    }
    let loggedin=localStorage.getItem('isLoggedin');
    if((localStorage.getItem('isLoggedin')=='true')){
      // this.AddToFav(stakeHolderId,index, 'test',false);
    }
    this.overlayService.setOverlayTemplates({
      body,
      footer,
      header,
      panelClass: "overlay-content-width-sm"
    });
    document.body.style.overflow = 'hidden'; // Optional: prevent scroll
    const appRoot = document.querySelector('app-root') as any;
    if (appRoot && appRoot.component) {
      appRoot.component.openSideOverlay(); // If manually bootstrapped
    } else {
      // fallback via service if needed
    }
    const content = ``;
    this.appComponent.openSideOverlay();
  }
 AddToFav(connectid:any,stakeHolderId:any) {
    try {
     // console.log('AddToFav called with:', { stakeHolderId, id, iscardFav, addFavProjectName: this.addFavProjectName });
      let payLoad: any = {
        id:'',
        projectName:'' ,
             stakeHolderId: stakeHolderId,
        stakeHolderIds: [stakeHolderId]
      };

      const request: RequestPayLoadFormat = {
        api: 'ADD_TO_FAVORITES',
        method: 'post',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false,
       requiresAuth: localStorage.getItem("isLoggedin")=="true",
        options: { responseType: 'text' } // Expect plain text response
      };
console.log(connectid)
      this.http.API_REQUEST(request).subscribe((response: any) => {
        console.log('AddToFav API response:', response); // <-- Log the response here
        if (response) {
          // Handle plain text response
          this.showAddFavSuccess = true;
           // Optionally show the message
           this.connectionList.forEach((group: any) => {
  const key = Object.keys(group)[0];
  const arr = group[key];

    const obj = this.connectionList.find((item: any) => item.connectId == connectid);
    if (obj) {
       const obj1 = obj.stakeHolderConnectionDetails.find((item1: any) => item1.stakeHolderId == stakeHolderId);
      obj1.stakeHolderCardDetail.isFavourite = true;
      this.appComponent.showCustomToast('Service Provider saved successfully! You can view it anytime in the My Favourites.','success');
    }
  
});
          // this.getCategoryDetails()
          
          // Show green, centered, fixed-bottom toaster
        return;
        }
       
      }, (error) => {
        console.error('AddToFav API error:', error);
      });
    } catch (error) { console.error(error) }
   
  }
   loginClick(){
    this.closeOverLay()
    this.router.navigate(['/mobile-signin/signin']);
  }
    closeOverLay()
  {
    this.showAddFavSuccess=false;
    this.selectedProjectIds = [];
    this.appComponent.closeSideOverlay();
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
  gotToPortfolio(categoryid:any){
  
    // this.router.navigate(['/home/portfolio'], { 
    //   queryParams: { 
    //     id: categoryid,
    //     categoryName: this.categoryName ,
    //     categoryId: this.categoryId,
    //     page:4
    //   }
    // });
  }
  closeModal() {
  this.showModal = false;
  this.appComponent.closeModal();
}
    removeFavourites(stakeholderId:any) {
      console.log("HIIIIIIIIIII")
      
      if(this.removeFavId){
      stakeholderId=this.removeFavId
      }
      try {
    
        let payLoad: any = {};
    
    
    
         const request: RequestPayLoadFormat = {
          loadURL: Config.BASE_POINT_API + 'User/Favourites/Remove/' + stakeholderId,
    
          method: 'delete',
          //  paramVal:country.id,
          type: 'API',
    
          loader: true,
    
          payLoad: payLoad,
    
          hideErrorMessage: false,
          api: ''
        };
    
    
    console.log(request)
    
        this.http.API_REQUEST(request).subscribe((response: any) => {
    let area=[]
    
          if (response) {
            console.log(response)
            
            if (this.connectionList && Array.isArray(this.connectionList)) {
                    this.connectionList.forEach((group: any) => {

      // const obj = this.connectionList.find((item: any) => item.id == stakeholderId);
      // if (obj) {
      //   obj.isFavourite = false;
      //   this.closeModal();
      //     }
            
          
           const obj = this.connectionList.find((item: any) => item.connectId == this.removeFavConnectId);
    if (obj) {
       const obj1 = obj.stakeHolderConnectionDetails.find((item1: any) => item1.stakeHolderId == this.removeFavId);
      obj1.stakeHolderCardDetail.isFavourite = false;
      this.closeModal();
      }
        
          })}}
        })
      } catch (error) { console.error(error) }
    }
  getConnections() {
    
    try {
      let payLoad: any = {};
      
      const request: RequestPayLoadFormat = {
        api: 'GET_CONNECTIONS',
        method: 'get',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false,
        requiresAuth: localStorage.getItem("isLoggedin")=="true" // Set to true if authentication is required
      };
   
      console.log('Request before API_REQUEST:', request);
      this.http.API_REQUEST(request).subscribe((response: any) => {
       if(response){
        let dataList:any[]=[]
        console.log(response)
      
        this.connectionList=response
        console.log(this.connectionList)
       }
      })
    } catch (error) { console.error(error) }
  }

}
