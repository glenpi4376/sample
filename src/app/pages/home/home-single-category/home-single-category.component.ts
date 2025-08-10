 import { Component, ViewChild, ViewChildren, ElementRef, TemplateRef, QueryList, ChangeDetectorRef } from '@angular/core';
import Swiper from 'swiper';
import { ActivatedRoute, Router } from '@angular/router';
import { IwButtonComponent } from '../../../components/iw-button/iw-button.component';
import { CategoryServiceService } from '../../../services/categoryService/category-service.service';
import { CommonModule } from '@angular/common';
import { Detail } from '../../../interface';// Corrected the path
import { AppComponent } from '../../../app.component'; // Adjust the path as needed
import { TestComponent } from '../../../test/test.component';
import { FilterComponent } from '../../../components/filter/filter.component';
//import { CommonServiceLayerService } from '../../../../services/common-service-layer.service';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';
import { ReactiveFormsModule, FormGroup, FormBuilder, FormArray, Validators, FormsModule } from '@angular/forms';
import { Config } from '../../admin/config/config';
import { LoaderServiceService } from '../../../components/loader/loader-service.service';
import { FooterComponent } from '../../../components/footer/footer.component';

interface AppliedFilter {
  filterCategory: string;
  filterId: string;
  label: string;
}
interface addedProj {
  id: string;
  name: string;
  stakeHolderIds:string;
}
interface Area {
  name: string;
  count: number;
}
interface ProjectType {
  id: number;
  label: string;
  selected: boolean;
  value: string;
}
@Component({
  selector: 'app-home-single-category',
  standalone: true,
  imports: [IwButtonComponent,FooterComponent,CommonModule,FilterComponent,ReactiveFormsModule,FormsModule],
  templateUrl: './home-single-category.component.html',
  styleUrl: './home-single-category.component.scss'
})
export class HomeSingleCategoryComponent {
  existingProjAndCreatenew=false
  isLoggedIn=false;
  showAddFavSuccess=false;
 pinCodeLength=6;
 selectedFavId:any;
   deleteProjectName=''
   deleteProjectId=''
   favProjList: addedProj[]=[];
 isCardFav=false;
 addFavProjectName: string = '';
 areaList:Area[] = [];
 projTypeList: ProjectType[] = [];
    appliedFilters: AppliedFilter[] = [];
  isfiltervisible=false;
  swiperInstances: Swiper[] = [];
  totalcount=0
   removeFavId:any=''
    filterForm!: FormGroup;
  categoryName:any=''
  categoryId:any;
  selectedProjectIds: string[] = [];
  continuationToken=null;
  categoryList:any;
  showModal = false;
  @ViewChildren('swiperRef') swiperElements!: QueryList<ElementRef>;
   stakeholderCards: any = { items: [] }
  @ViewChild(TestComponent) rightModal!: TestComponent;
  areas: string[] = ['Residential', 'Commercial', 'Industrial', 'Retail', 'Hospitality', 'Healthcare', 'Educational', 'Office'];
  popoverClass = 'filter-popover-single-category';
 constructor(private router: Router,
    private activatedRoute: ActivatedRoute,
    private categoryListService: CategoryServiceService,
    private commonService: CommonServiceLayerService ,
    private appComponent: AppComponent, // Replace 'any' with the actual type of appComponent if known
    private http: CommonServiceLayerService,
     private cdr: ChangeDetectorRef,
     private fb: FormBuilder,
     private overlayService: CommonServiceLayerService ,
     
    private loaderService: LoaderServiceService
) {
  
}  
isModalVisible = false;
 getFilterLabel(category: string, id: string): string {
    switch (category) {
      case 'filter-project-type':
        return  `${id}`;
      case 'filter-style':
        return id.charAt(0).toUpperCase() + id.slice(1);
      case 'filter-ratings':
        
        this.removeFilter({ filterCategory: 'filter-ratings', filterId: id, label: '' });
        return `${id} star`;
      case 'filter-budget':
        switch (id) {
          case '15to20': return '15-20 Lakhs';
          case '21to25': return '21-25 Lakhs';
          case '26to30': return '26-30 Lakhs';
          case '31to35': return '31-35 Lakhs';
          case '36to40': return '36-40 Lakhs';
          case '41to45': return '41-45 Lakhs';
          case '46to50': return '46-50 Lakhs';
          case '50andabove': return '50+ Lakhs';
        }
        return id;
      case 'filter-experience':
        return id.replace('to', '-') + ' years';
      case 'zipCode':
        this.removeFilter({ filterCategory: 'zipCode', filterId: id, label: '' });
        return `Pin Code: ${id}`;
      default:
        return id;
    }
  }
  getAreaList(stakeholderId:any) {
    try {
  
      let payLoad: any = {};
  
  
  
       const request: RequestPayLoadFormat = {
        loadURL: Config.BASE_POINT_API + 'Filter/Location/List/' + stakeholderId,
  
        method: 'get',
        //  paramVal:country.id,
        type: 'API',
  
        loader: true,
  
        payLoad: payLoad,
  requiresAuth:false,
        hideErrorMessage: false,
        api: ''
      };
  
  
  console.log(request)
  
      this.http.API_REQUEST(request).subscribe((response: any) => {
  let area=[]
  
        if (response) {
          console.log(response)
          let listData:any[]=[]
          
          response.forEach((data:any)=>{
           listData.push({name: data.locationName, count: data.count})
          })
          
          this.areaList=listData;
          console.log(this.areaList)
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
      
        } 
      })
    } 
    catch (error) {
      
       console.error(error) }
  }

  getProjectType() {
    try {
      let payLoad: any = {};
      const request: RequestPayLoadFormat = {
        api: 'GET_PROJECT_TYPE',
        method: 'post',
        type: 'API',
        loader: true,
        requiresAuth:false,
        payLoad: payLoad,
        hideErrorMessage: false
      };
  
      this.http.API_REQUEST(request).subscribe((response: any) => {
        if (response) {
          let listData: ProjectType[] = [];
          response.forEach((data: any) => {
            listData.push({ 
              id: data.id,
              label: data.projectType, 
              selected: false,
              value: data.projectType 
            });
          });
          this.projTypeList = listData;
        }
      });
    } catch (error) { console.error(error) }
  }
  addFilter(category: string, id: string): void {
    const exists = this.appliedFilters.some(f => f.filterCategory === category && f.filterId === id);
    if (exists) return;

    const label = this.getFilterLabel(category, id);
    this.appliedFilters.push({ filterCategory: category, filterId: id, label });
  }

  removeFilter(filter: { filterCategory: string; filterId: string; label: string }) {
    // Remove from applied filters
    this.appliedFilters = this.appliedFilters.filter(f => 
      !(f.filterCategory === filter.filterCategory && f.filterId === filter.filterId)
    );

    // Update form values based on filter category
    const formValue = this.filterForm.value;
    switch (filter.filterCategory) {
      case 'area':
        const areaArray = this.filterForm.get('area') as FormArray;
        const areaIndex = areaArray.value.indexOf(filter.filterId);
        if (areaIndex !== -1) {
          areaArray.removeAt(areaIndex);
        }
        break;
      case 'projectType':
        const projectTypeArray = this.filterForm.get('projectTypes') as FormArray;
        const projectTypeIndex = projectTypeArray.value.indexOf(filter.filterId);
        if (projectTypeIndex !== -1) {
          projectTypeArray.removeAt(projectTypeIndex);
        }
        break;
      case 'rating':
        const ratingsArray = this.filterForm.get('ratings') as FormArray;
        const ratingIndex = ratingsArray.value.indexOf(parseInt(filter.filterId));
        if (ratingIndex !== -1) {
          ratingsArray.removeAt(ratingIndex);
        }
        break;
    }

    // Reset pagination
    this.continuationToken = null;
    this.stakeholderCards = { items: [], continuationToken: null };

    // Refresh data
    this.getCategoryList();
  }
onfilterClick(){
  this.isfiltervisible=!this.isfiltervisible
}
toggleModal() {
  this.isModalVisible = !this.isModalVisible;
}
setPinCodeValidator(): void {
  const pinControl = this.filterForm.get('pinCode');

  const optionalExactDigitPattern = new RegExp(`^\\d{${this.pinCodeLength}}$`);

  pinControl?.setValidators([
    Validators.pattern(optionalExactDigitPattern) // No required
  ]);
  pinControl?.updateValueAndValidity();
}


  ngOnInit(): void {
    this.isLoggedIn = localStorage.getItem('isLoggedin') === 'true';
    this.filterForm = this.fb.group({
      pinCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      area: this.fb.array([]),
      projectTypes: this.fb.array([]),
      ratings: this.fb.array([]),
      experience: this.fb.array([]),
      budget: this.fb.array([]),
      style: this.fb.array([])
    });
    this.setPinCodeValidator();
    
    this.activatedRoute.queryParams.subscribe(params => {
      
      this.categoryName = params['name'];
      this.categoryId = params['id'];

      if(this.categoryId!==null){
        this.getCategoryList()
        // this.getfavProjects()
        this.getAreaList(this.categoryId)
      }
    });
    
    this.getProjectType(); // Add this line to fetch project types
    if(this.isLoggedIn){
      // this.getfavProjects()
    }
  }
    getfavProjects() {
    
      try {
        let payLoad: any = {};
        
        const request: RequestPayLoadFormat = {
          api: 'GET_FAV_HOME',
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
          response.forEach((item:any)=>{
            if(dataList.length<4){
            dataList.push({id:item.id,name:item.projectName,stakeHolderIds:item.stakeHolderIds[0]})
            }
          })
          this.favProjList=dataList
          console.log(this.favProjList)
         }
        })
      } catch (error) { console.error(error) }
    }
    showAddNewProj(){
    
      this.existingProjAndCreatenew=true
    }
    
  onCheckboxChange(event: any, formArrayName: string) {
    const checkArray = this.filterForm.get(formArrayName) as FormArray;
    const value = event.target.value;
    
    if (formArrayName === 'projectTypes') {
      // For project types, implement single select behavior
      if (event.target.checked) {
        // Clear existing selections
        while (checkArray.length) {
          checkArray.removeAt(0);
        }
        // Add the new selection
        checkArray.push(this.fb.control(value));
      } else {
        // If unchecking, remove the value
        const index = checkArray.value.indexOf(value);
        if (index !== -1) {
          checkArray.removeAt(index);
        }
      }
    } else {
      // For other checkboxes, maintain existing multi-select behavior
      if (event.target.checked) {
        if (!checkArray.value.includes(value)) {
          checkArray.push(this.fb.control(value));
        }
      } else {
        const index = checkArray.value.indexOf(value);
        if (index !== -1) {
          checkArray.removeAt(index);
        }
      }
    }
  }

  setRating(rating: number): void {
    const ratingsArray = this.filterForm.get('ratings') as FormArray;
    const ratingIndex = ratingsArray.value.indexOf(rating);
    
    if (ratingIndex === -1) {
      // Add rating if not already selected
      ratingsArray.push(this.fb.control(rating));
    } else {
      // Remove rating if already selected
      ratingsArray.removeAt(ratingIndex);
    }
  }

  onFilterClear() {
    // Reset the entire form
    this.filterForm.reset();

    // Clear all form arrays
    const ratingsArray = this.filterForm.get('ratings') as FormArray;
    const projectTypesArray = this.filterForm.get('projectTypes') as FormArray;
    const areaArray = this.filterForm.get('area') as FormArray;

    // Clear ratings array
    while (ratingsArray.length) {
      ratingsArray.removeAt(0);
    }

    // Clear project types array
    while (projectTypesArray.length) {
      projectTypesArray.removeAt(0);
    }

    // Clear area array
    while (areaArray.length) {
      areaArray.removeAt(0);
    }

    // Reset pin code
    this.filterForm.get('pinCode')?.patchValue('');

    // Clear applied filters
    this.appliedFilters = [];

    // Reset data
    this.stakeholderCards.items = [];
    this.continuationToken = null;
    this.totalcount = 0;

    // Refresh the list
    this.getCategoryList();

    // Close sidebars
    this.closeAllSidebars();
    this.isfiltervisible = false;

    // Close the side overlay if it's open
    this.appComponent.closeSideOverlay();
  }

  onFilter() {
    const formValue = this.filterForm.value;
    const selectedAreas = formValue.area || [];
    const selectedProjectTypes = formValue.projectTypes || [];
    const selectedRatings = formValue.ratings || [];

    // Clear existing filters
    this.appliedFilters = [];

    // Add area filters
    selectedAreas.forEach((area: string) => {
      this.appliedFilters.push({
        filterCategory: 'area',
        filterId: area,
        label: area
      });
    });

    // Add project type filters
    selectedProjectTypes.forEach((type: string) => {
      this.appliedFilters.push({
        filterCategory: 'projectType',
        filterId: type,
        label: type
      });
    });

    // Add rating filters
    selectedRatings.forEach((rating: number) => {
      this.appliedFilters.push({
        filterCategory: 'rating',
        filterId: rating.toString(),
        label: `${rating} Stars`
      });
    });

    // Reset pagination
    this.continuationToken = null;
    this.stakeholderCards = { items: [], continuationToken: null };

    // Make API request with filters
    this.getCategoryList();
    this.closeAllSidebars();
    this.isfiltervisible = false;

    // Close the side overlay if it's open
    this.appComponent.closeSideOverlay(); 
  }
  opendeleteFavModal(body: TemplateRef<any>, footer: TemplateRef<any>,header:String,id:any) {

    this.removeFavId=id;
      this.commonService.setOverlayTemplates({
        body,
        footer,
        header
      });
      this.appComponent.openModal(this.appComponent.shareModal);
    }
  closeAllSidebars() {
    // implement sidebar close logic
  }
  getCategoryList() {
    try {
      let payLoad: any = {};
      let budget = [];
      let experience = [];
      let style = [];
      
      let projectType = this.filterForm.value?.projectTypes || [];
      let ratings = this.filterForm.value?.ratings || [];
      let zipCode = (this.filterForm.value?.pinCode)?.toString();
      let area = this.filterForm.value?.area || [];

      payLoad = {
        StakeHolderTypeId: this.categoryId,
        budget: [],
        zipCode: zipCode,
        experience: [],
        style: [],
        projectType: projectType,
        rating: ratings,
        continuationToken: this.continuationToken,
        area: area
      }

      const request: RequestPayLoadFormat = {
        api: 'GET_DASHBOARD_FILTER',
        method: 'post',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false,
        requiresAuth: localStorage.getItem("isLoggedin")=="true" // Set to true if authentication is required
      };

     this.http.API_REQUEST(request).subscribe({
  next: (response: any) => {
    if (response && Array.isArray(response.items)) {
      const existingIds = new Set(this.stakeholderCards.items.map((item: any) => item.id));

      response.items.forEach((item: any) => {
        if (!existingIds.has(item.id)) {
          this.stakeholderCards.items.push(item);
        }
      });

      this.totalcount = response.items.length;
      this.continuationToken = response.continuationToken;
    }
  },
 error: (err) => {
  console.error('API error caught in component:', err);

  // Check the full structure
  console.log('Full error:', err);

  // Defensive access
  const statusCode = err?.statusCode;
  const message = err?.message;

  if (statusCode === 401) {
    // Show message or redirect
     this.getCategoryList();
    console.warn('Unauthorized:', message);
  } else {
    console.warn('Other error:', message);
  }

  localStorage.setItem('isLoggedin', 'false');
  
 
}

});

  }
     catch (error) { console.error(error) }
  }

  trackById(index: number, item: any): any {
  return item.id; // or any unique key like item.code or item.slug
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

submitToMyFav() {
  this.showAddFavSuccess=false
  if (!this.selectedProjectIds.length) {
    this.errorMessage = 'Please select a project';
    return;
  }
  const selectedProject = this.favProjList.find(
    proj => proj.id === this.selectedProjectIds[0]
  );
  if (selectedProject) {
   let id= selectedProject.id;
    this.addFavProjectName= selectedProject.name;
    this.AddToFav(this.selectedFavId)
   
    // Use selectedProject.id and selectedProject.name as needed
  } else {
    console.warn('Selected project not found in favProjList');
  }

}
 
gotoMyfav(){
  this.closeOverLay()
  this.router.navigate(['/home/my-favourites']);
}
gotToPortfolio(categoryid:any){
  
    this.router.navigate(['/home/portfolio'], { 
      queryParams: { 
        id: categoryid,
        categoryName:  this.categoryName,
        categoryId: this.categoryId,
        page:2
      }
    });
  }
  closeOverLay()
  {
    this.showAddFavSuccess=false;
    this.selectedProjectIds = [];
    this.appComponent.closeSideOverlay();
  }
  addtoFavSubmit(){
    
    this.showAddFavSuccess=false
    if(this.isLoggedIn){
   
      this.AddToFav(this.selectedFavId)
    }
  }
  AddToFav(stakeHolderId:any) {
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
        requiresAuth: true,
        options: { responseType: 'text' } // Expect plain text response
      };

      this.http.API_REQUEST(request).subscribe((response: any) => {
        console.log('AddToFav API response:', response); // <-- Log the response here
        if (response) {
          // Handle plain text response
          this.showAddFavSuccess = true;
           // Optionally show the message
           
           this.stakeholderCards.items.forEach((group: any) => {
  const key = Object.keys(group)[0];
  const arr = group[key];

    
    const obj = this.stakeholderCards.items.find((item: any) => item.id == stakeHolderId);
    if (obj) {
      obj.isFavourite = true;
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
 goToHome() {
   this.router.navigate(['/home/all-category']);
  }
  goToLogin(){

    this.router.navigate(['mobile-signin/signin']);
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
        autoplay: {
          delay: 3000,
          disableOnInteraction: false
        },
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

closeModal() {
  this.showModal = false;
  this.appComponent.closeModal();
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
  OnBackClick(){
    this.router.navigate(['/home/all-category']);
  }
  onProjectSelectionChange(projectId: string, isChecked: boolean) {
    if (isChecked) {
      this.selectedProjectIds = [projectId]; // Only one selection allowed
    } else {
      this.selectedProjectIds = [];
    }
    console.log('Updated selected projects:', this.selectedProjectIds);
  }
  set errorMessage(value: string) {
    this._errorMessage = value;
    if (value) {
      setTimeout(() => {
        this._errorMessage = '';
        this.cdr.markForCheck();
      }, 5000);
    }
  }
  get errorMessage(): string {
    return this._errorMessage;
  }
  private _errorMessage: string = '';
  showCustomToast(message: string) {
    const toast = document.createElement('div');
    toast.innerText = message;
    toast.style.position = 'fixed';
    toast.style.left = '50%';
    toast.style.bottom = '40px';
    toast.style.transform = 'translateX(-50%)';
    toast.style.background = '#28a745';
    toast.style.color = '#fff';
    toast.style.padding = '16px 32px';
    toast.style.borderRadius = '24px';
    toast.style.fontSize = '18px';
    toast.style.fontWeight = 'bold';
    toast.style.zIndex = '9999';
    toast.style.textAlign = 'center';
    toast.style.boxShadow = '0 2px 12px rgba(0,0,0,0.15)';
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.transition = 'opacity 0.5s';
      toast.style.opacity = '0';
      setTimeout(() => document.body.removeChild(toast), 500);
    }, 10000);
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
          
          if (this.stakeholderCards.items && Array.isArray(this.stakeholderCards.items)) {
                  this.stakeholderCards.items.forEach((group: any) => {
  const key = Object.keys(group)[0];
  
  // const arr = group[key];

    const obj = this.stakeholderCards.items.find((item: any) => item.id == stakeholderId);
    if (obj) {
      obj.isFavourite = false;
      this.closeModal();
        }
          
        
     
      
        })}}
      })
    } catch (error) { console.error(error) }
  }

  showRedToast(message: string) {
    const toast = document.createElement('div');
    toast.innerText = message;
    toast.style.position = 'fixed';
    toast.style.left = '50%';
    toast.style.bottom = '40px';
    toast.style.transform = 'translateX(-50%)';
    toast.style.background = '#d32f2f';
    toast.style.color = '#fff';
    toast.style.padding = '16px 32px';
    toast.style.borderRadius = '24px';
    toast.style.fontSize = '18px';
    toast.style.fontWeight = 'bold';
    toast.style.zIndex = '9999';
    toast.style.textAlign = 'center';
    toast.style.boxShadow = '0 2px 12px rgba(0,0,0,0.15)';
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.transition = 'opacity 0.5s';
      toast.style.opacity = '0';
      setTimeout(() => document.body.removeChild(toast), 500);
    }, 5000);
  }
}


