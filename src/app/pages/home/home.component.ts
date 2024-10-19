import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { CarouselModule } from 'ngx-bootstrap/carousel';
import { HeaderComponent } from '../../components/header/header.component';
import { CategoryComponent } from './category/category.component';
import { IwCarouselModule } from '../../components/iw-carousel/iw-carousel.module';
import { ToastrComponent } from '../../components/toastr/toastr.component';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../services/common-service-layer.service';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { IwCarouselComponent } from '../../components/iw-carousel/iw-carousel.component';
import { Detail } from '../../interface';
import { SingleCategoryViewModule } from '../../components/single-category-view/single-category-view.module';
import { SingleCategoryViewComponent } from '../../components/single-category-view/single-category-view.component';
interface category{
  id: string,
        name: string,
        ranking: number,
        starRating: number,
        stakeHolderType: string,
        imagesForCards:string[],
        projectsExecutedViaApp:string
}

interface GroupedDetails {
  [key: string]: Detail[]; // Using a string index to allow dynamic keys
}
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, NgSelectModule, FormsModule, CarouselModule, HeaderComponent, CategoryComponent, IwCarouselComponent,SingleCategoryViewComponent, ToastrComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})

export class HomeComponent {
  categorySelected='';
  isShowAll=true;
  @ViewChild('owlCar') owlCar!: any;
 
  designers = [
    {
      name: 'Interior Designer 1',
      active: true,
      dots: [1, 2, 3, 4, 5],
      icons: [1, 2], // For simplicity, you can replace this with actual icon data
      projects: [1, 2, 3, 4, 5], // Dummy project representation
      projectCount: 0,
      location: 'Hennur',
      projectsExecuted: 10
    },
    {
      name: 'Interior Designer 2',
      active: false,
      dots: [1, 2, 3, 4, 5],
      icons: [1, 2],
      projects: [1, 2, 3, 4, 5],
      projectCount: 0,
      location: 'Hennur',
      projectsExecuted: 10
    },
    {
      name: 'Interior Designer 3',
      active: false,
      dots: [1, 2, 3, 4, 5],
      icons: [1, 2],
      projects: [1, 2, 3, 4, 5],
      projectCount: 0,
      location: 'Hennur',
      projectsExecuted: 10
    }
  ];

  itemsPerSlide = 2.5;
  singleSlideOffset = true;

  slidesChangeMessage = '';

  slides = [
    { image: '../../../assets/images/int_designer.svg' },
    { image: '../../../assets/images/architect.svg' },
    { image: '../../../assets/images/int_designer.svg' },
    { image: '../../../assets/images/architect.svg' },
    { image: '../../../assets/images/int_designer.svg' },
  ];

  onSlideRangeChange(indexes: number[] | void): void {
    this.slidesChangeMessage = `Slides have been switched: ${indexes}`;
  }
  isLoggedin = true
  categoryList: any = [{
    id: 1,
    icon: "../../../assets/images/int_designer.svg",
    name: "Interior Designers"
  },
  {
    id: 2,
    icon: "../../../assets/images/architect.svg",
    name: "Architects"
  },
  {
    id: 3,
    icon: "../../../assets/images/project_manager.svg",
    name: "Project Managers"
  },
  {
    id: 4,
    icon: "../../../assets/images/cost_ctn.svg",
    name: "Cost Consultants"
  },
  {
    id: 4,
    icon: "../../../assets/images/legal_ctn.svg",
    name: "Legal Consultants"
  },
  ]
  public searchTerm: string | undefined;
  location!: string;
  searchItems = [{ name: 'Interior Designers' }, { name: 'Architects' }];
  locationItems = [{ name: 'New York' }, { name: 'Los Angeles' }];
  showFav = true;
  constructor(private router: Router, private http: CommonServiceLayerService) {

  }
  public selectedLocation = { id: 1, name: 'Bangalore' };
  public selectedSearchItem = null;
  menuVisible = false;
  selectedCityName: any;

  categorygroupedDetails: GroupedDetails = {};
  @ViewChild('collapseMenu') collapseMenu!: ElementRef;
  @ViewChild('searchInput') searchInput!: ElementRef;
  isSmallScreen = false;
  ngOnInit(): void {
    this.categoryChunks = this.chunkCategories(this.categoryList, 2);
    this.getCategoryDetails();

  }
  carouselOptions: OwlOptions = {


    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 400,
    nav: false,
    navText: ['', ''],
    center: false,
    items: 5,
    autoHeight: true,

    startPosition: 0,
    responsive: {
      0: {
        items: 2.4
      },
      100: {
        items: 2.5
      },
      750: {
        items: 4.5
      },
    }
  };
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {

    const clickedInside = (event.target as HTMLElement).closest('.input-container');
    if (!clickedInside && !this.searchQuery) {
      this.showCategorySearch = false;
      this.isInputVisible = false;
    } else {

      this.showCategorySearch = true;
      this.isInputVisible = true;
    }
  }

  categoryLists = [{ img: "", name: "architect1" }, { img: "", name: "architect2" }, { img: "", name: "architect3" }]
  cities3 = [
    { id: 1, name: 'Vilnius', avatar: '//www.gravatar.com/avatar/b0d8c6e5ea589e6fc3d3e08afb1873bb?d=retro&r=g&s=30 2x' },
    { id: 2, name: 'Kaunas', avatar: '//www.gravatar.com/avatar/ddac2aa63ce82315b513be9dc93336e5?d=retro&r=g&s=15' },
    { id: 3, name: 'Pavilnys', avatar: '//www.gravatar.com/avatar/6acb7abf486516ab7fb0a6efa372042b?d=retro&r=g&s=15' }
  ];
  items = [{ name: "a", id: 1 }]
  showCategorySearch = false;
  selectedItem: any;
  isMenuOpen = false;
  categoryChunks: any[] = [];
  isInputVisible = false; // To toggle input visibility
  searchQuery = ''; // To hold the search query

  currentIndex = 0;

  goToPrevious() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  goToNext() {
    if (this.currentIndex < this.categoryChunks.length - 1) {
      this.currentIndex++;
    }
  }
  toggleInput() {

    this.isInputVisible = !this.isInputVisible; // Toggle visibility
    this.showCategorySearch = true
    this.isInputVisible = true;

    if (this.isInputVisible) {
      setTimeout(() => {
        this.searchInput.nativeElement.focus(); // Focus the input after it's rendered
      }, 0); // Use a timeout to allow for rendering
    }

  }


  groupByCategory(details: any[]) {

 
    return details.reduce((acc, curr) => {
      if (!acc[curr.stakeHolderType]) {
        acc[curr.stakeHolderType] = [];
      }
      acc[curr.stakeHolderType].push(curr);
      return acc;
    }, {});
  }
  toggleMenu() {

    this.isMenuOpen = !this.isMenuOpen;
  }
  onsearchclick() {

    this.showCategorySearch = true
    this.isInputVisible = true;

    if (this.isInputVisible) {
      setTimeout(() => {
        this.searchInput.nativeElement.focus(); // Focus the input after it's rendered
      }, 0); // Use a timeout to allow for rendering
    }

  }
  chunkCategories(arr: any[], chunkSize: number) {

    const result = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      result.push(arr.slice(i, i + chunkSize));
    }
    return result;
  }

  getCategoryDetails() {
    try {

      let payLoad: any = {};
      payLoad.id = '1';

      payLoad.city = "Bangalore",
        payLoad.countye_Code = "91",
        payLoad.country_Name = "India",
        payLoad.state = "Karnataka",
        payLoad.Area = "Some Nagar",
        payLoad.zip_Code = "123456"


      const request: RequestPayLoadFormat = {

        api: 'GET_CATEGORY_DETAILS',

        method: 'post',

        type: 'API',

        loader: true,

        payLoad: payLoad,

        hideErrorMessage: false
      };



      this.http.API_REQUEST(request).subscribe((response: category[]) => {


        if (response) {
          console.log(response)
          const ArchitectList=[...new Set(response.map((item:category) => item.stakeHolderType))];
          console.log(ArchitectList)
          const groupList=[...new Set(response.map((item:category) => item.stakeHolderType))];
          console.log(groupList)
          let categorydict : { [key: string]: any[] } = {};
          groupList.forEach((data)=>{
           categorydict[data] = [];
          })
          const apiResponse=response;
          apiResponse.forEach((item)=>{
            if (categorydict.hasOwnProperty(item.stakeHolderType)) {
              categorydict[item.stakeHolderType].push(item); // Push the item to the corresponding key's array
            }
          })
          console.log(categorydict)
          this.categorygroupedDetails = this.groupByCategory(response);
          console.log(this.categorygroupedDetails);
        }
      })
    } catch (error) { console.error(error) }
  }
  getGroupedKeys() {
    return Object.keys(this.categorygroupedDetails);
  }
  @HostListener('window:resize', ['$event'])

  onResize(event: Event) {

    this.isSmallScreen = window.innerWidth < 990;
    // this.reinitializeCarousel();
  }

  // Method to reinitialize carousel options
  reinitializeCarousel() {
    this.carouselOptions.items = this.getNewItemCount(); // Update item count based on new size
    this.destroyCarousel()
    this.carouselOptions = {


      loop: true,
      mouseDrag: true,
      touchDrag: true,
      pullDrag: true,
      dots: false,
      navSpeed: 400,
      nav: false,
      navText: ['', ''],
      center: false,
      items: 5,
      autoHeight: true,

      startPosition: 0,
      responsive: {
        0: {
          items: 2.4
        },
        100: {
          items: 2.4
        },
        750: {
          items: 4.5
        },
      }
    };
    // this.owlCar.refresh(); // Refresh the carousel
  }
  destroyCarousel() {
    if (this.owlCar) {
     // this.owlCar.destroy(); // Use destroy method to clean up the carousel
    }
  }
  getNewItemCount(): number {
    const width = window.innerWidth;
    if (width < 600) {
      return 1;
    } else if (width < 900) {
      return 2;
    } else {
      return 3;
    }
  }
  onViewAll(category:any){
console.log(category)
this.isShowAll=false;
this.categorySelected=category;
  }
}
