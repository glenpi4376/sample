import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { HomeRoutingModule } from './home-routing.module';
import { HeaderComponent } from '../../components/header/header.component';
import { CategoryComponent } from './category/category.component';
import { IwCarouselModule } from '../../components/iw-carousel/iw-carousel.module';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    HomeRoutingModule,
    HeaderComponent,
    RouterModule,
    IwCarouselModule,
    NgbModule
  ]
})
export class HomeModule { }
