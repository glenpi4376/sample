import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';

import { appRoutes } from './app.routes';
import { HomeComponent } from './pages/home/home.component';
import { NgSelectModule } from '@ng-select/ng-select';

import { CarouselModule } from 'ngx-bootstrap/carousel';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { HomeModule } from './pages/home/home.module';
import { TestComponent } from './test/test.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CategoryComponent } from './pages/home/category/category.component';
import { LoaderServiceService } from './components/loader/loader-service.service';
import { HttpLayerService } from '../services/http-layer.service';
import { IwCarouselComponent } from './components/iw-carousel/iw-carousel.component';
import { AdminComponent } from './pages/admin/admin.component';
import { MobileSignupModule } from './pages/mobile-signup/mobile-signup.module';

@NgModule({
  declarations: [AppComponent,HomeComponent,TestComponent,CategoryComponent,IwCarouselComponent,AdminComponent],
  imports: [
    CommonModule,
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    NgSelectModule,
    SlickCarouselModule,
    CarouselModule,
 HomeModule,
 MobileSignupModule
 

   
  ],
  providers:[LoaderServiceService,HttpLayerService],
  bootstrap: [AppComponent] 

})
export class AppModule { }
