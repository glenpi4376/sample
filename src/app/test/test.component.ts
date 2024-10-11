import { Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CarouselModule, OwlOptions, SlidesOutputData } from 'ngx-owl-carousel-o';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [CommonModule,
   CarouselModule],
  templateUrl: './test.component.html',
  styleUrl: './test.component.scss',
 
})
export class TestComponent {
  @ViewChild('owlCar') owlCar!: any;
  carouselData:any[]=[
    { class: 'red',id:1 },
    { class: 'green',id:2 },
    { class: 'blue',id:3 },
    { class: 'pink',id:4 }
  ]
  products: any[] = [
    { class: 'red',id:1 },
    { class: 'green',id:2 },
    { class: 'blue',id:3 },
    { class: 'pink',id:4 },
  ];
  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3.3
      },
      940: {
        items: 4.5
      }
    },
    nav: true
  }

  activeSlides!: SlidesOutputData;
  slidesStore!: any[];
  constructor() {}

  getPassedData(data: SlidesOutputData) {
    this.activeSlides = data;
    console.log(this.activeSlides);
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
        items: 2.4
      },
      740: {
        items: 4.4
      },
    }
  };
  products1: any[] = [
    { class: 'red' },
    { class: 'green' },
    { class: 'blue' },
    { class: 'pink' },
    { class: 'gray' },
    { class: 'violet' },
    { class: 'brown' },
  ];
  categoryList:any=[{
    id:1,
    icon:"../../../assets/images/int_designer.svg",
    name:"Interior Designers"
  },
  {
    id:2,
    icon:"../../../assets/images/architect.svg",
    name:"Architects"
  },
  {
    id:3,
    icon:"../../../assets/images/project_manager.svg",
    name:"Project Managers"
  },
  {
    id:4,
    icon:"../../../assets/images/cost_ctn.svg",
    name:"Cost Consultants"
  },
  {
    id:4,
    icon:"../../../assets/images/legal_ctn.svg",
    name:"Legal Consultants"
  },
]
}
