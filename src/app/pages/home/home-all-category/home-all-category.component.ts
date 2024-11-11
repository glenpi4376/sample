import { Component, Input } from '@angular/core';
import { CarouselModule } from 'ngx-bootstrap/carousel/carousel.module';
import { CarouselComponent } from 'ngx-owl-carousel-o';
import { IwCarouselModule } from '../../../components/iw-carousel/iw-carousel.module';
import { CommonModule } from '@angular/common';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';
import { Router } from '@angular/router';
import { CategoryServiceService } from '../../../services/categoryService/category-service.service';
import { CategoryComponent } from '../category/category.component';

@Component({
  selector: 'app-home-all-category',
  standalone: true,
  imports: [IwCarouselModule,CommonModule,CategoryComponent],
  templateUrl: './home-all-category.component.html',
  styleUrl: './home-all-category.component.scss'
})
export class HomeAllCategoryComponent {
  categorySelected='';
  @Input() categorygroupedDetails : any[]=[];
  constructor(private router: Router, private http: CommonServiceLayerService,private categoryListService: CategoryServiceService) {

  }
  ngOnInit(): void {
    this.categorygroupedDetails= this.categoryListService.getCategory()
    // const categoryList=this.categoryListService.getCategory()
    // if(!categoryList.length)
    // {
    // this.getCategoryDetails();
    // }else{
    //   this.categorygroupedDetails=this.categoryListService.getCategory()
    // }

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
}
