import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { HomeAllCategoryComponent } from './home-all-category/home-all-category.component';
import { HomeSingleCategoryComponent } from './home-single-category/home-single-category.component';
import { TestComponent } from '../../test/test.component';
import { MobileSignupComponent } from '../mobile-signup/mobile-signup.component';
import { TestHomeComponent } from './test-home/test-home.component';
import { PortfolioComponent } from './portfolio/portfolio.component';
import { ViewAllReviewComponent } from './view-all-review/view-all-review.component';
import { MyFavComponent } from './my-fav/my-fav.component';
import { MyConnectionsComponent } from './my-connections/my-connections.component';
import { SpDashboardComponent } from './sp-dashboard/sp-dashboard.component';
import { ProfileComponent } from './profile/profile.component';
const routes: Routes = [
  {path: '', component: HomeComponent,
    children: [
       {path: '', component: HomeAllCategoryComponent},

      // { path: '', redirectTo: 'all-category', pathMatch: 'full' },
      {path: 'test-home', component: TestHomeComponent},
      {path: 'single-category', component: HomeSingleCategoryComponent},
      {path: 'all-category', component: HomeAllCategoryComponent},
       {path: 'portfolio', component: PortfolioComponent},
       {path: 'view-all-review', component: ViewAllReviewComponent},
       {path: 'my-favourites', component: MyFavComponent},
       {path: 'my-connections', component: MyConnectionsComponent},
       {path: 'profile', component: ProfileComponent},
       {path: 'service_provider_dashboard', component: SpDashboardComponent},
    ]
  },
  {path: 'test', component: TestComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
