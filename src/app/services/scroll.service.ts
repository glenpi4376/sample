import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ScrollService {
  constructor(private router: Router) {
    // Subscribe to router events
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      // Add a small delay to ensure content is loaded
      setTimeout(() => {
        this.scrollToTop();
      }, 100);
    });
  }

  scrollToTop(): void {
    // Try multiple methods to ensure it works across different browsers
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
    
    // Fallback methods
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }
} 