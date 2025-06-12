import { NgModule } from '@angular/core';
import { CommonModule, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';

import { appRoutes as routes } from './app.routes';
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
import { NgbModule, NgbToastModule } from '@ng-bootstrap/ng-bootstrap';
import { ToasterModule } from './components/toaster/toaster.module';
import { CardListComponent } from './pages/home/card-list/card-list.component';
import { IwSideoverlayComponent } from './iw-sideoverlay/iw-sideoverlay.component';
import { ScrollService } from './services/scroll.service';

@NgModule({
  declarations: [AppComponent,HomeComponent,TestComponent,IwSideoverlayComponent,CategoryComponent,IwCarouselComponent,AdminComponent,CardListComponent],
  imports: [
    CommonModule,
    FormsModule,
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'enabled' // This enables scrolling to top
    }),
    
    NgSelectModule,
    SlickCarouselModule,
    CarouselModule,
 HomeModule,
 MobileSignupModule,
 NgbToastModule,
 ToasterModule,
 NgbModule
 

   
  ],
  providers: [
    { provide: LocationStrategy, useClass: PathLocationStrategy },
    LoaderServiceService,
    HttpLayerService,
    ScrollService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
