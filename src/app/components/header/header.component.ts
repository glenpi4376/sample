import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import { CommonServiceLayerService } from '../../../services/common-service-layer.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule,NgSelectModule,FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  isLoggedin=false
  itemsPerSlide = 2.5;
  singleSlideOffset = true;
 
  slidesChangeMessage = '';
 
  slides = [
    {image: '../../../assets/images/int_designer.svg'},
    {image: '../../../assets/images/architect.svg'},
    {image: '../../../assets/images/int_designer.svg'},
    {image: '../../../assets/images/architect.svg'},
    {image: '../../../assets/images/int_designer.svg'},
  ];
 onLogin(event:any){
  event.preventDefault();
    this.router.navigate(['/mobile-signin/signin'])
 }
  onSlideRangeChange(indexes: number[]|void): void {
    this.slidesChangeMessage = `Slides have been switched: ${indexes}`;
  }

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
  public searchTerm: string | undefined;
  location!: string;
  searchItems = [{ name: 'Interior Designers' }, { name: 'Architects' }];
  locationItems = [{ name: 'New York' }, { name: 'Los Angeles' }];
  showFav=true;
  constructor(private router: Router,private commonService:CommonServiceLayerService) {

  }
public selectedLocation={ id: 1, name: 'Bangalore' };
public selectedSearchItem=null;
menuVisible = false;
selectedCityName:any;
@ViewChild('collapseMenu') collapseMenu!: ElementRef;
@ViewChild('searchInput') searchInput!: ElementRef;
  ngOnInit(): void {
    
     this.isLoggedin=(localStorage.getItem('isLoggedin')=='true')?true:false;
   
  }
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    
      const clickedInside = (event.target as HTMLElement).closest('.input-container');
      if (!clickedInside && !this.searchQuery) {
          this.showCategorySearch = false;
          this.isInputVisible = false; 
      }else{
        
        this.showCategorySearch = true;
          this.isInputVisible = true; 
      }
  }

  categoryLists=[{img:"",name:"architect1"},{img:"",name:"architect2"},{img:"",name:"architect3"}]
  cities3 = [
    {id: 1, name: 'Vilnius', avatar: '//www.gravatar.com/avatar/b0d8c6e5ea589e6fc3d3e08afb1873bb?d=retro&r=g&s=30 2x'},
    {id: 2, name: 'Kaunas', avatar: '//www.gravatar.com/avatar/ddac2aa63ce82315b513be9dc93336e5?d=retro&r=g&s=15'},
    {id: 3, name: 'Pavilnys', avatar: '//www.gravatar.com/avatar/6acb7abf486516ab7fb0a6efa372042b?d=retro&r=g&s=15'}
];
  items=[{name:"a",id:1}]
  showCategorySearch=false;
  selectedItem:any;
  isMenuOpen = false;
  categoryChunks: any[] =[];
  isInputVisible = false; // To toggle input visibility
  searchQuery = ''; // To hold the search query

  // toggleInput() {
  //   
  //   this.showCategorySearch = true;
  //     this.isInputVisible = true;   // Show input on click
  // }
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
    this.showCategorySearch=true
    this.isInputVisible = true; 
   
    if (this.isInputVisible) {
      setTimeout(() => {
          this.searchInput.nativeElement.focus(); // Focus the input after it's rendered
      }, 0); // Use a timeout to allow for rendering
  }

}

  toggleMenu() {
    
    this.isMenuOpen = !this.isMenuOpen;
  }
  onsearchclick(){
    
    this.showCategorySearch=true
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
  onLogout(){
    
    this.commonService.logout();
    this.isLoggedin = false;

  // Optional: Trigger UI update if necessary
  // For example, reset selected values like the search term or location
  this.selectedSearchItem = null;
  this.selectedLocation = { id: 1, name: 'Bangalore' };
  this.router.navigate(['/home'])
  }
 
}
