import { Component, EventEmitter, HostListener, Input, Output, ViewChild } from '@angular/core';
import { Detail } from '../../../interface';
import { CarouselModule, OwlOptions, SlidesOutputData } from 'ngx-owl-carousel-o';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { StarRatingModule } from 'angular-star-rating';
import { CommonModule } from '@angular/common';
import { throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { IwButtonComponent } from '../../../components/iw-button/iw-button.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { IwModalPopupComponent } from '../../../components/iw-modal-popup/iw-modal-popup.component';
import { SideModalComponent } from '../../../side-modal/side-modal.component';
import { IwPhoneNumberComponent } from '../../../components/iw-phone-number/iw-phone-number.component';
 interface PhotosApi {
  albumId?: number;
  id: string;
  title?: string;
  url?: string;
  thumbnailUrl?: string;
}
@Component({
  selector: 'app-card-list',
  standalone: true,
  imports: [SideModalComponent,FormsModule ,ReactiveFormsModule ,IwPhoneNumberComponent,CommonModule, NgSelectModule, FormsModule, CarouselModule,StarRatingModule,IwButtonComponent,IwModalPopupComponent],
  templateUrl: './card-list.component.html',
  styleUrl: './card-list.component.scss'
})
export class CardListComponent {
  showViewAll=true;
  shoAllcard=false;
  visibleCards: any[] = [];
  isMobileSubmitted=false;
  isSubmitted=false;
  isfiltervisible=false;
  isModalVisible=false;
  apiData: PhotosApi[]=[ {
    "albumId": 1,
    "id": '1',
    "title": "accusamus beatae ad facilis cum similique qui sunt",
    "url": "https://via.placeholder.com/600/92c952",
    "thumbnailUrl": "https://via.placeholder.com/150/92c952"
  } , {
    "albumId": 2,
    "id": '2',
    "title": "oo",
    "url": "https://via.placeholder.com/600/92c952",
    "thumbnailUrl": "https://via.placeholder.com/150/92c952"
  } ];
  userRating: number = 3.5;
  @ViewChild('owlCar') owlCar!: any;
  @Output() textboxEvent = new EventEmitter<string>();
  @Output() categorySelectedEvent = new EventEmitter<string>();
  
  @Input() heading='';
  // designers: Designer[] = [
 @Input() carouselList:Detail[]= [];
 carouselOptions: OwlOptions = {
  items: 1,         // Number of items to display per slide
    loop: true,       // Loop the carousel
    autoplay: false,   // Enable autoplay
    autoplayTimeout: 3000,  // Time between each slide (3 seconds)
    autoplayHoverPause: true, // Pause autoplay on hover
    nav: false,        // Show previous and next navigation arrows
    dots: true, 
    autoWidth: true,
    autoHeight: true,

};
  mobilevalidationForm!: FormGroup;
constructor(private readonly http: HttpClient,private modalService: NgbModal,    private formBuilder: FormBuilder,){}
cardLimit: number = 4;

// Method to dynamically get the card limit based on screen size
toggleModal() {
  this.isModalVisible = !this.isModalVisible;
}
onsaveClick(item:any){
  
  this.isModalVisible=!this.isModalVisible
}
getCardLimit(): number {
  if (window.innerWidth <= 576) {
    return 1; // For small screens, show 1 card
  } else if (window.innerWidth <= 992) {
    return 2; // For medium screens, show 2 cards
  } else {
    return 4; // For large screens, show 4 cards
  }
}
limit: number = 4; 
 ngOnInit(): void {
  console.log(this.carouselList)
  this.updateVisibleCards();
this.fetch()
  this.mobilevalidationForm = this.formBuilder.group({
      mobileNo: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    });
 }
 onOTPSubmit(){}
 fetch() {
  const api = `https://jsonplaceholder.typicode.com/albums/1/photos?_start=0&_limit=${this.limit}`;
  const http$ = this.http.get<PhotosApi>(api);

  http$.subscribe(
    (res:any) => (this.apiData = res),
    (err:any) => throwError(err)
  );
}
onViewAll(category:any){

  this.categorySelectedEvent.emit(category);
}
  // Update the visible cards based on the screen size
  updateVisibleCards(): void {
    const limit = this.getCardLimit();
    
    this.visibleCards = this.carouselList.slice(0, limit);
  }

  // Listen for window resize to update the visible cards
  @HostListener('window:resize', ['$event'])
  onResize(event:any) {
    this.updateVisibleCards();
  }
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

//  ngAfterViewInit() {
//   this.initializeCustomDots();
// }

// initializeCustomDots() {
//   const owl = this.owlCar.owlCarousel;
//   const dotsContainer = document.getElementById('dotsContainer');
//   const numberOfSlides = 5 // Get the number of slides

//   // Create dots dynamically
//   for (let i = 0; i < numberOfSlides; i++) {
//     const dot = document.createElement('div');
//     dot.classList.add('dot');
//     dot.addEventListener('click', () => {
//       owl.to(i); // Navigate to the clicked slide
//     });
//     dotsContainer?.appendChild(dot);
//   }
//    // Update the active dot when the slide changes
//    owl.on('changed.owl.carousel', (event: any) => {
//     const activeIndex = event.item.index; // Get the active slide index
//     this.updateActiveDot(activeIndex);
//   });

//   // Handle navigation via prev/next buttons
//   owl.on('next.owl.carousel', () => {
//     this.updateDotColorOnNavigation(owl);
//   });

//   owl.on('prev.owl.carousel', () => {
//     this.updateDotColorOnNavigation(owl);
//   });
// }

updateActiveDot(activeIndex: number) {
  const dotsContainer = document.getElementById('dotsContainer');
  const dots = dotsContainer?.getElementsByClassName('dot');

  if (dots) {
    for (let i = 0; i < dots.length; i++) {
      if (i === activeIndex) {
        dots[i].classList.add('active');
      } else {
        dots[i].classList.remove('active');
      }
    }
  }
}

updateDotColorOnNavigation(owl: any) {
  const activeIndex = owl.items().index(owl.current()); // Get the active slide index after navigation
  this.updateActiveDot(activeIndex);
}
open() {
  const modalRef = this.modalService.open(IwModalPopupComponent);

}
}
