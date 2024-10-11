import { Component, EventEmitter, HostListener, input, Input, Output, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CarouselModule, OwlOptions, SlidesOutputData } from 'ngx-owl-carousel-o';
import { CommonModule } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { Detail } from '../../interface';

// interface Designer {
//   name: string;
//   active: boolean;
//   dots: number[];
//   icons: number[];
//   projects: number[];
//   projectCount: number;
//   location: string;
//   projectsExecuted: number;
// }

@Component({
  selector: 'lib-iw-carousel',
  standalone: true,
  imports: [CommonModule, NgSelectModule, FormsModule, CarouselModule],
  templateUrl: './iw-carousel.component.html',
  styleUrls: ['./iw-carousel.component.scss'],
})
export class IwCarouselComponent {
  @ViewChild('owlCar') owlCar!: any;
  @Output() textboxEvent = new EventEmitter<string>();
  @Input() carouselList:Detail[]= [];
  @Input() heading='';
  // designers: Designer[] = [
  //   {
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
        items:1},
      700: {
        items: 2.5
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
  
  onResize(event: Event) {
  
    this.isSmallScreen = window.innerWidth < 990;
    this.reinitializeCarousel();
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
          items: 2.4
        },
        700: {
          items: 2.4
        },
        900: {
          items: 4.5
        },
      }
    };
    this.owlCar.refresh(); // Refresh the carousel
  }
  destroyCarousel() {
    if (this.owlCar) {
      this.owlCar.destroy(); // Use destroy method to clean up the carousel
    }
  }
  ngOnInit(): void {
    //this.categoryChunks = this.chunkCategories(this.categoryList, 2);
   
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
  