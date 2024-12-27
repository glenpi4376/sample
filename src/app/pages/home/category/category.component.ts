import { Component, HostListener, Input, input, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CarouselModule, OwlOptions, SlidesOutputData } from 'ngx-owl-carousel-o';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { NgSelectModule } from '@ng-select/ng-select';


@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, NgSelectModule, FormsModule, CarouselModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.scss'
})
export class CategoryComponent {
  @Input() categorygroupedDetails:any[]=[];
  @ViewChild('owlCar') owlCar!: any;
  displayList:any[]=[];
  categoryList: any = []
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
    icon: "../../../assets/images/Turnkey.png",
    name: "Turnkey Contractors"
  },
  {
    id: 4,
    icon: "../../../assets/images/consultants.svg",
    name: "Consultants"
  },
  ]
  showsmallview = false;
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
  isDisplayCategory=false;
  innerwidth=window.innerWidth
  isSmallScreen: boolean = window.innerWidth < 750;
  activeSlides!: SlidesOutputData;
  categoryChunks: any[] = [];
  // Method to get the number of items based on screen size
  constructor(private router: Router){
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
    this.owlCar.refresh(); // Refresh the carousel
  }
  destroyCarousel() {
    if (this.owlCar) {
      this.owlCar.destroy(); // Use destroy method to clean up the carousel
    }
  }
  ngOnInit(): void {
  
    this.categoryChunks = this.chunkCategories(this.categoryList, 2);
    const keys = this.categorygroupedDetails
  .filter(obj => {
    const value = Object.values(obj)[0];  // Get the value of the first (and only) key
    return Array.isArray(value) && value.length > 0;  // Check if it's a non-empty array
  })
  .map(obj => Object.keys(obj)[0]); 
 
 console.log( keys)
this.categoryFullList.forEach((data:any)=>{
  if (keys.includes(data.name)){
    this.categoryList.push(data)
  }
})
    // this.categoryList.forEach((item:any)=>{
    //   console.log(item.name)
    //   console.log(keys)
    //   console.log(keys.includes(item.name))
    //   if(keys.includes(item.name))
    //   {this.displayList.push(item)}})
      console.log(this.displayList)
      this.isDisplayCategory=true;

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
  onViewAll(category:any){
    
    console.log(category)
    this.router.navigateByUrl('/home/single-category/' +   category);
      }
}
