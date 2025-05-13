import { Component, ViewChild, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { CommonServiceLayerService } from '../services/common-service-layer.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'inweaver-ui';
  isSideOverlayOpen = false;
  overlayContent = '';
  private animationDuration = 300;
  headerTpl: TemplateRef<any> | null = null;
  bodyTpl: TemplateRef<any> | null = null;
  footerTpl: TemplateRef<any> | null = null;
  isOverlayOpen = false;


  closeOverlay() {
    this.isSideOverlayOpen=false
    this.overlayService.closeOverlay();
      setTimeout(() => {
      this.isSideOverlayOpen = false;
      this.overlayContent = '';
      document.body.style.overflow = '';
    }, this.animationDuration);
  }
  constructor(private router: Router, private overlayService: CommonServiceLayerService) {
  this.overlayService.header$.subscribe((tpl) => (this.headerTpl = tpl));
  this.overlayService.body$.subscribe((tpl) => (this.bodyTpl = tpl));
  this.overlayService.footer$.subscribe((tpl) => (this.footerTpl = tpl));

  }
  ngOnInit(): void {
    if (!localStorage.getItem('access_token')) {
      localStorage.setItem('access_token', 'false');
      this.router.navigateByUrl('/home');
    }
  }

  openSideOverlay(content: string = ''): void {
    this.overlayContent = content;
    this.isSideOverlayOpen = true;
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      const overlayContent = document.querySelector('.overlay-content');
      if (overlayContent) {
        overlayContent.classList.add('open');
      }
    }, 0);
  }

  closeSideOverlay(): void {
    const overlayContent = document.querySelector('.overlay-content');
    if (overlayContent) {
      overlayContent.classList.remove('open');
    }

    // Close the overlay after the animation duration
    setTimeout(() => {
      this.isSideOverlayOpen = false;
      this.overlayContent = '';
      document.body.style.overflow = '';
       const sideoverlayContent = document.querySelector('.side-overlay');
    if (sideoverlayContent) {
      sideoverlayContent.classList.remove('active');
    }
    }, this.animationDuration);
    
  }
  
  // closeSideOverlay(): void {
  //   debugger;
  //   const overlayContent = document.querySelector('.overlay-content');
  //   if (overlayContent) {
  //     overlayContent.classList.remove('open');
  //   }
  //   const sideoverlayContent = document.querySelector('.side-overlay');
  //   if (sideoverlayContent) {
  //     sideoverlayContent.classList.remove('active');
  //   }
  //   // Close the overlay after the animation duration
  //   setTimeout(() => {
  //     this.isSideOverlayOpen = false;
  //     this.overlayContent = '';
  //     document.body.style.overflow = '';
  //   }, this.animationDuration);
  // }
}
