import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToasterService, ToasterMessage } from '../../services/toaster.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-toaster',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="toasterMessage.show" 
         [ngClass]="{'bg-success': toasterMessage.type === 'success', 'bg-danger': toasterMessage.type === 'error'}"
         class="position-fixed top-0 end-0 p-3" 
         style="z-index: 1001;">
      <div class="toast show" role="alert" aria-live="assertive" aria-atomic="true">
        <div class="toast-header d-flex justify-content-between">
          <strong class="me-auto">{{toasterMessage.type === 'success' ? 'Success' : 'Error'}}</strong>
          <button type="button" class="btn-close" (click)="closeToaster()" aria-label="Close"></button>
        </div>
        <div class="toast-body text-white">
          <strong>{{toasterMessage.message}}</strong>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .toast {
      min-width: 300px;
    }
    .toast-body {
      padding: 0.75rem;
    }
  `]
})
export class ToasterComponent implements OnInit, OnDestroy {
  toasterMessage: ToasterMessage = {
    message: '',
    type: 'error',
    show: false
  };
  private subscription: Subscription = new Subscription();

  constructor(private toasterService: ToasterService) {}

  ngOnInit() {
    this.subscription = this.toasterService.toaster$.subscribe(message => {
      this.toasterMessage = message;
    });
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  closeToaster() {
    this.toasterService.hideToaster();
  }
}