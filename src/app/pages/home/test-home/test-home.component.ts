import { Component, Input, TemplateRef } from '@angular/core';
import Swiper from 'swiper';
import { Navigation,Pagination } from 'swiper/modules';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';
import { Router } from '@angular/router';
import { ToastrService } from '../../../components/toastr/toastr.service';
import { CategoryServiceService } from '../../../services/categoryService/category-service.service';
import { ToasterService } from '../../../components/toaster/toaster.service';
import { CommonModule } from '@angular/common';
import { CategoryComponent } from '../category/category.component';
import { CardListComponent } from '../card-list/card-list.component';
Swiper.use([Navigation, Pagination]);
@Component({
  selector: 'app-test-home',
  standalone: true,
  imports: [CommonModule,CategoryComponent,CardListComponent],
  templateUrl: './test-home.component.html',
  styleUrl: './test-home.component.scss'
})
export class TestHomeComponent {
   searchInput: HTMLInputElement | null = document.querySelector('.search-input');
   architectCards: NodeListOf<HTMLElement> = document.querySelectorAll('.turnkey-cards');
   interiorDesCards: NodeListOf<HTMLElement> = document.querySelectorAll('.interior-cards');
   consultantCards: NodeListOf<HTMLElement> = document.querySelectorAll('.consultants-cards');
   searchRes: HTMLElement | null = document.querySelector('.search-results');

   saveButtons: NodeListOf<HTMLElement> = document.querySelectorAll('.img-save');
   savedButtons: NodeListOf<HTMLElement> = document.querySelectorAll('.img-saved');
   swiper!: Swiper;
    turnkeyContractors: any[] = []

  categoryFullList: any = [{
    id: 1,
    icon: "../../../assets/images/int_designer.svg",
    name: "Interior Designers"
  },
  
 {
    id: 3,
    icon: "../../../assets/images/project_manager.svg",
    name: "Project Managers"
  },
  {
    id: 4,
    icon: "../../../assets/images/cost_ctn.svg",
    name: "Turnkey Contractors"
  },
  {
    id: 4,
    icon: "../../../assets/images/legal_ctn.svg",
    name: "Consultants"
  },
  ]
  sortedCategory:any[]=[];
  categorySelected='';
  template!: TemplateRef<any>;
linkToShare='https://www.figma.com/design/PQhqvBhJCcbIE5Lvp8OHdm/Inweaver-New?node-id=774-43851&node-type=frame&m=dev'
  @Input() categorygroupedDetails : any[]=[];
  constructor(private router: Router,private toastr:ToastrService, private http: CommonServiceLayerService,private categoryListService: CategoryServiceService,private toastService:ToasterService) {

  }
  ngOnInit(): void {
    this.getCategoryDetails();
    this.toastr.toast('error','Error','hi',true)
    //in button
   // this.copyLink()
//  this.shareLinkOnWhatsApp();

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
    this.categoryFullList.forEach((category:any) => {
      // Find the matching object in categorygroupedDetails
      const group = this.categorygroupedDetails.find(group => {
        const groupName = Object.keys(group)[0]; // Extract the key (name)
        return groupName === category.name; // Check if name matches
      });
    
      // Only push to sortedList if a match was found
    let val:any=(Object.values(group))[0]
      if (val.length>0) {
        
        this.sortedCategory.push(group);
      }
    });
    
    console.log(this.sortedCategory);
    
    
    // const categoryList=this.categoryListService.getCategory()
    // if(!categoryList.length)
    // {
    // this.getCategoryDetails();
    // }else{
    //   this.categorygroupedDetails=this.categoryListService.getCategory()
    // }

  }
  initSwipers() {
    const swipers = document.querySelectorAll('.mySwiper');
    swipers.forEach((swiperElement: Element) => {
      new Swiper(swiperElement as HTMLElement, {
        pagination: {
          el: (swiperElement as HTMLElement).querySelector('.swiper-pagination') as HTMLElement,
          clickable: true,
          dynamicBullets: false,
        },
        navigation: {
          nextEl: (swiperElement as HTMLElement).querySelector('.swiper-button-next') as HTMLElement,
          prevEl: (swiperElement as HTMLElement).querySelector('.swiper-button-prev') as HTMLElement,
        },
        loop: true,
        autoHeight: true,
        centeredSlides: true,
        effect: 'slide',
        speed: 400,
      });
    });
  }
  
   ngAfterViewInit() {
    // Register Swiper modules
    Swiper.use([Navigation, Pagination]);

    // Initialize all Swipers
    const swipers = document.querySelectorAll('.mySwiper');
    swipers.forEach((swiperElement: Element) => {
      new Swiper(swiperElement as HTMLElement, {
        pagination: {
          el: (swiperElement as HTMLElement).querySelector('.swiper-pagination') as HTMLElement,
          clickable: true,
          dynamicBullets: false,
        },
        navigation: {
          nextEl: (swiperElement as HTMLElement).querySelector('.swiper-button-next') as HTMLElement,
          prevEl: (swiperElement as HTMLElement).querySelector('.swiper-button-prev') as HTMLElement,
        },
      
        loop: true,
        autoHeight: true,
        centeredSlides: true,
        effect: 'slide',
        speed: 400,
      });
    });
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

        hideErrorMessage: false
      };



      this.http.API_REQUEST(request).subscribe((response: any) => {


        if (response) {
          console.log(response)
          // const ArchitectList=[...new Set(response.map((item:category) => item.stakeHolderType))];
          // console.log(ArchitectList)
          // const groupList=[...new Set(response.map((item:category) => item.stakeHolderType))];
          // console.log(groupList)
          // let categorydict : { [key: string]: any[] } = {};
          // groupList.forEach((data)=>{
          //  categorydict[data] = [];
          // })
          // const apiResponse=response;
          // apiResponse.forEach((item)=>{
          //   if (categorydict.hasOwnProperty(item.stakeHolderType)) {
          //     categorydict[item.stakeHolderType].push(item); // Push the item to the corresponding key's array
          //   }
          // })
          // console.log(categorydict)
          this.categorygroupedDetails = response.groupedResponse;
          console.log(this.categorygroupedDetails);
          this.categoryListService.setCategory(this.categorygroupedDetails);
          
          this.categoryFullList.forEach((category:any) => {
            // Find the matching object in categorygroupedDetails
            const group = this.categorygroupedDetails.find(group => {
              const groupName = Object.keys(group)[0]; // Extract the key (name)
              return groupName === category.name; // Check if name matches
            });
          
            // Only push to sortedList if a match was found
          let val:any=(Object.values(group))[0]
            if (val.length>0) {
              
              this.sortedCategory.push(group);
              setTimeout(() => {
                this.initSwipers();
              }, 0);
            }
          });
       
            // Only return keys that have a non-empty array
          
          // console.log(this.sortedCategory);
        } 
      })
    } catch (error) { console.error(error) }
  }
  onViewAll(category:any){
    console.log(category)
    this.categorySelected=category;
    this.router.navigateByUrl('/home/single-category/' +   this.categorySelected);
      }
      getObjectKeys(obj: any): string[] {
        return Object.keys(obj);
      }
      openSideOverlay(sidebarId: string) {
        debugger;
        const sidebar = document.querySelector(`.${sidebarId}`);
        const body = document.body;
        if (!sidebar) return;
        let overlay = document.querySelector('.body-overlay');
        if (!overlay) {
          overlay = document.createElement('div');
          overlay.className = 'body-overlay';
          document.body.appendChild(overlay);
          overlay.addEventListener('click', () => this.closeAllSidebars());
        }
        // Close all other sidebars except the one being opened
        const sidebars = document.querySelectorAll('.mobile-menu, .filter');
        sidebars.forEach(sb => {
          if (sb !== sidebar) sb.classList.remove('show');
        });
        sidebar.classList.add('show');
        body.classList.add('no-scroll');
        overlay.classList.add('active');
      }
      
      closeAllSidebars() {
        
        const sidebars = document.querySelectorAll('.mobile-menu, .filter');
        const body = document.body;
        const overlay = document.querySelector('.body-overlay');
        sidebars.forEach(sidebar => sidebar.classList.remove('show'));
        body.classList.remove('no-scroll');
        if (overlay) overlay.classList.remove('active');
      }
}
