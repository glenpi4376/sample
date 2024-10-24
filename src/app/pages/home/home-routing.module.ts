import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { HomeAllCategoryComponent } from './home-all-category/home-all-category.component';
import { HomeSingleCategoryComponent } from './home-single-category/home-single-category.component';
const routes: Routes = [
  {path: '', component: HomeComponent,
    children: [
      {path: 'single-category/:category', component: HomeSingleCategoryComponent},
      {path: 'all-category', component: HomeAllCategoryComponent},]
  },
 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
