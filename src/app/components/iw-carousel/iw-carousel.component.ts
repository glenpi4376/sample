import { Component, EventEmitter, HostListener, input, Input, Output, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CarouselModule, OwlOptions, SlidesOutputData } from 'ngx-owl-carousel-o';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { Detail } from '../../interface';
import { StarRatingModule } from 'angular-star-rating';



@Component({
  selector: 'lib-iw-carousel',
  standalone: true,
  imports: [CommonModule, NgSelectModule, FormsModule, CarouselModule,StarRatingModule],
  templateUrl: './iw-carousel.component.html',
  styleUrls: ['./iw-carousel.component.scss'],
})
export class IwCarouselComponent {

  userRating: number = 3.5;
  @ViewChild('owlCar') owlCar!: any;
  @Output() textboxEvent = new EventEmitter<string>();
  @Output() categorySelectedEvent = new EventEmitter<string>();
  
  @Input() heading='';
  // designers: Designer[] = [
 @Input() carouselList:Detail[]= []; //   {
  //     name: 'Interior Designer 1',
  //     active: true,
  //     dots: [1, 2, 3, 4, 5],
  //     icons: [1, 2],
  //     projects: [1, 2, 3, 4, 5],
  //     projectCount: 0,
  //     location: 'Hennur',
  //     projectsExecuted: 10,
  //   },
  //   {
  //     name: 'Interior Designer 2',
  //     active: false,
  //     dots: [1, 2, 3, 4, 5],
  //     icons: [1, 2],
  //     projects: [1, 2, 3, 4, 5],
  //     projectCount: 0,
  //     location: 'Hennur',
  //     projectsExecuted: 10,
  //   },
  //   {
  //     name: 'Interior Designer 3',
  //     active: false,
  //     dots: [1, 2, 3, 4, 5],
  //     icons: [1, 2],
  //     projects: [1, 2, 3, 4, 5],
  //     projectCount: 0,
  //     location: 'Hennur',
  //     projectsExecuted: 10,
  //   },
  //   {
  //     name: 'Interior Designer 3',
  //     active: false,
  //     dots: [1, 2, 3, 4, 5],
  //     icons: [1, 2],
  //     projects: [1, 2, 3, 4, 5],
  //     projectCount: 0,
  //     location: 'Hennur',
  //     projectsExecuted: 10,
  //   },
  //   {
  //     name: 'Interior Designer 3',
  //     active: false,
  //     dots: [1, 2, 3, 4, 5],
  //     icons: [1, 2],
  //     projects: [1, 2, 3, 4, 5],
  //     projectCount: 0,
  //     location: 'Hennur',
  //     projectsExecuted: 10,
  //   },
  // ];
  showsmallview=false;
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
    items: 3.5,
    autoHeight: true,
    
    startPosition: 0,
    responsive: {
      0: {
        items:1.1},
      500: {
        items: 2.2
      },
      900: {
        items: 3.5
      },
    }
  };
  isSmallScreen: boolean = window.innerWidth < 900;
  activeSlides!: SlidesOutputData;
  categoryChunks: any[] =[];
   // Method to get the number of items based on screen size
   getNewItemCount(): number {
    const width = window.innerWidth;
    if (width < 600) {
      return 1;
    } else if (width < 900) {
      return 2.5;
    } else {
      return 3.1;
    }
  }
  
  // HostListener to listen for resize events
  @HostListener('window:resize', ['$event'])
  percentage =0; // Example: 76% rating
  
  // Method to convert percentage to a 5-star rating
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
  onResize(event: Event) {
  
    this.isSmallScreen = window.innerWidth < 990;
    // this.reinitializeCarousel();
    const cards=Math.ceil(this.getNewItemCount())
    if (this.carouselList.length<cards){
      while(this.carouselList.length<cards){
this.carouselList.push({cardTitle:'',name:'',ranking:0,starRating:0, stakeHolderType: '',
  imagesForCards: [  ],
  location:{area:''},
  projectsExecutedViaApp:0})

      }
      
      

    }
  }
  onViewAll(category:any){

    this.categorySelectedEvent.emit(category);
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
      items: this.getNewItemCount(),
      autoHeight: true,
      
      startPosition: 0,
      responsive: {
        0: {
          items: 1.1
        },
        500: {
          items: 2.2
        },
        900: {
          items: 3.5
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
  ngOnInit(): void {
    //this.categoryChunks = this.chunkCategories(this.categoryList, 2);
    console.log(this.carouselList)
    console.log(Math.ceil(2.1))
    console.log(Math.ceil(2.5))
    debugger;
    const cards=Math.ceil(this.getNewItemCount())
    if (this.carouselList.length<cards){
      while(this.carouselList.length<cards){
this.carouselList.push({cardTitle:'',name:'',ranking:0,starRating:0, stakeHolderType: '',
  imagesForCards: [  ],
  location:{area:''},
  projectsExecutedViaApp:0})

      }
      let i=4
      

    }
   
  }
  changeDotColor(event: Event) {
    const dots = document.querySelectorAll('.dot');
    
    // Reset all dots to their original state
    dots.forEach(dot => {
      dot.classList.remove('selected');
    });

    // Add 'selected' class to the clicked dot
    (event.target as HTMLElement).classList.add('selected');
  }
  chunkCategories(arr: any[], chunkSize: number) {
      
    const result = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      result.push(arr.slice(i, i + chunkSize));
    }
    return result;
  }
  getPassedData(data: SlidesOutputData) {
    this.activeSlides = data;
    console.log(this.activeSlides);
  }
  }
  