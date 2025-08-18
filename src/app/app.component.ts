import { Component, ViewChild, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ToasterComponent } from './components/toaster/toaster.component';
import { LoaderServiceService } from './components/loader/loader-service.service';
import { LoaderState } from './components/loader/loader-state';
import { ScrollService } from './services/scroll.service';

import { CommonServiceLayerService } from '../services/common-service-layer.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ToasterComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'inweaver-ui';
  isSideOverlayOpen = false;
  overlayContent = '';
  private animationDuration = 300;
  headerTpl: String | null = null;
  panelClassTpl: String | null = '';
  bodyTpl: TemplateRef<any> | null = null;
  footerTpl: TemplateRef<any> | null = null;
  isOverlayOpen = false;
  private modalRef: NgbModalRef | null = null;
  @ViewChild('shareModal') shareModal!: TemplateRef<any>;
  currentUrl: string = window.location.href;
  whatsappUrl: string = `https://wa.me/?text=${encodeURIComponent(this.currentUrl)}`;
  linkedinUrl: string = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(this.currentUrl)}`;
  twitterUrl: string = `https://twitter.com/intent/tweet?url=${encodeURIComponent(this.currentUrl)}`;
  instagramUrl: string = `https://www.instagram.com/share?url=${encodeURIComponent(this.currentUrl)}`;
  facebookUrl: string = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(this.currentUrl)}`;
  showLoader = false;

  closeOverlay() {

     this.headerTpl;
  this.panelClassTpl= null;
  this.bodyTpl=null;
  this.footerTpl = null;
    this.isSideOverlayOpen=false
    this.overlayService.closeOverlay();
      setTimeout(() => {
      this.isSideOverlayOpen = false;
      this.overlayContent = '';
      document.body.style.overflow = '';
    }, this.animationDuration);
  }
  constructor(
    private cdr: ChangeDetectorRef,
    private router: Router, 
    private overlayService: CommonServiceLayerService, 
    private modalService: NgbModal, 
    private loaderService: LoaderServiceService,
    private scrollService: ScrollService
  ) {
  this.overlayService.header$.subscribe((tpl) => {
    
       this.headerTpl = tpl === '' ? null : tpl;
});
  this.overlayService.body$.subscribe((tpl) => {this.bodyTpl = tpl? tpl : null});
  this.overlayService.footer$.subscribe((tpl) => {this.footerTpl = tpl? tpl : null});
  this.overlayService.panelClass$.subscribe((tpl) => {this.panelClassTpl = tpl? tpl : null});
  // Subscribe to loader state
  this.loaderService.loaderState.subscribe((state: LoaderState) => {
    this.showLoader = state.show;
    this.cdr.detectChanges();
  });
  // The ScrollService will handle scroll-to-top on navigation automatically
  }
  ngOnInit(): void {
    this.loaderService.toast$.subscribe(({ message, type }) => {
      this.showCustomToast(message, type);
    });
    if (!localStorage.getItem('access_token')) {
      localStorage.setItem('access_token', 'false');
      this.router.navigateByUrl('/home');
    }
  }
    showCustomToast1(message: string, type: string) {
    // Your existing toast logic
    console.log(`[Toast: ${type}] ${message}`);
    // or use ToastrService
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
  this.isSideOverlayOpen = false; // This removes the 'active' class immediately
  this.cdr.detectChanges();       // Force DOM update right now

  const overlayContent = document.querySelector('.overlay-content');
  if (overlayContent) {
    overlayContent.classList.remove('open');
  }

  setTimeout(() => {
    this.overlayContent = '';
    document.body.style.overflow = '';
  }, this.animationDuration);
}

openModal(content: any) {
  if( this.panelClassTpl=="overlay-content-width-lg-800"){
  this.modalRef = this.modalService.open(content, {
    backdrop: 'static',
    keyboard: false,
    size: 'lg', centered: true
  });
}else{
    this.modalRef = this.modalService.open(content, {
    backdrop: 'static',
    keyboard: false,
  });
}
  document.body.classList.add('modal-open');
}

closeModal() {
  if (this.modalRef) {
    this.modalRef.close();
    this.modalRef = null;
    document.body.classList.remove('modal-open');
  }
}

shareOnFacebook() {
  const fullUrl = window.location.href;
  const encodedUrl = encodeURIComponent(fullUrl);
  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  window.open(facebookShareUrl, 'facebook-share-dialog', 'width=626,height=436');
}

shareOnTwitter() {
  const fullUrl = window.location.href;
  const title = encodeURIComponent('Check this out!');
  const twitterShareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(fullUrl)}&text=${title}`;
  window.open(twitterShareUrl, 'twitter-share-dialog', 'width=626,height=436');
}

shareOnWhatsApp() {
  const fullUrl = window.location.href;
  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(fullUrl)}`;
  window.open(whatsappShareUrl, 'whatsapp-share-dialog', 'width=626,height=436');
}

shareViaEmail() {
  const subject = 'Check this out!';
  const body = `I thought you might be interested in this: ${this.currentUrl}`;
  window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

copyShareLink() {
  const input = document.querySelector('.portfolio-share-link') as HTMLInputElement;
  if (input) {
    input.select();
    try {
      navigator.clipboard.writeText(input.value).then(() => {
        const button = document.querySelector('.portfolio-link-copy-btn') as HTMLButtonElement;
        if (button) {
          button.textContent = 'Copied!';
          setTimeout(() => {
            button.textContent = 'Copy';
          }, 2000);
        }
      });
    } catch (err) {
      document.execCommand('copy');
      const button = document.querySelector('.portfolio-link-copy-btn') as HTMLButtonElement;
      if (button) {
        button.textContent = 'Copied!';
        setTimeout(() => {
          button.textContent = 'Copy';
        }, 2000);
      }
    }
  }
}

showCustomToast(message: string, type: string, textColor: string = '#FBF6F2') {
  
  let backgroundColor=''
  if(type=='success'){
    backgroundColor= '#048A81'
  }
  if(type=='danger'){
       backgroundColor= 'red'
  }
  const toast = document.createElement('div');
  toast.innerText = message;
  toast.className = 'custom-toast';
  toast.style.background = backgroundColor;
  toast.style.color = textColor;
  toast.style.position = 'fixed';
  toast.style.left = '50%';
  toast.style.bottom = '0';
  toast.style.transform = 'translateX(-50%)';
  toast.style.zIndex = '2147483647';
  toast.style.width = '703px';
  toast.style.height = '44px';
  toast.style.display = 'flex';
  toast.style.alignItems = 'center';
  toast.style.justifyContent = 'center';
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => document.body.removeChild(toast), 500);
  }, 5000);
}




  
  // closeSideOverlay(): void {
  //   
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



