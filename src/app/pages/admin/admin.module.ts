import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../components/header/header.component';
import { IwCarouselModule } from '../../components/iw-carousel/iw-carousel.module';
import { RouterModule } from '@angular/router';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    HeaderComponent,
    RouterModule,
    IwCarouselModule
    
  ]
})
export class HomeModule { }
