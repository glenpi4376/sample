/// <reference types="@angular/localize" />

import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { appRoutes } from './app/app.routes';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';
import { LocationStrategy, PathLocationStrategy } from '@angular/common';
import { LoaderServiceService } from './app/components/loader/loader-service.service';
import { HttpLayerService } from './services/http-layer.service';
import { ScrollService } from './app/services/scroll.service';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(appRoutes),
    provideAnimations(),
    provideHttpClient(),
    { provide: LocationStrategy, useClass: PathLocationStrategy },
    LoaderServiceService,
    HttpLayerService,
    ScrollService
  ]
}).catch(err => console.error(err));
