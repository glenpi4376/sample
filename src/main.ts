/// <reference types="@angular/localize" />

import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { appRoutes } from './app/app.routes';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';
import { LocationStrategy, PathLocationStrategy, registerLocaleData } from '@angular/common';
import { LoaderServiceService } from './app/components/loader/loader-service.service';
import { HttpLayerService } from './services/http-layer.service';
import { ScrollService } from './app/services/scroll.service';
import hi from '@angular/common/locales/hi';
import { FormsModule } from '@angular/forms';
import { importProvidersFrom } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

registerLocaleData(hi);

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(appRoutes),
    provideAnimations(),
    provideHttpClient(),
    { provide: LocationStrategy, useClass: PathLocationStrategy },
    LoaderServiceService,
    HttpLayerService,
    ScrollService,
    importProvidersFrom(FormsModule),
    provideAnimationsAsync()
  ]
}).catch(err => console.error(err));
