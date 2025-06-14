import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ToasterMessage {
  message: string;
  type: 'success' | 'error';
  show: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ToasterService {
  private toasterSubject = new BehaviorSubject<ToasterMessage>({
    message: '',
    type: 'error',
    show: false
  });

  toaster$ = this.toasterSubject.asObservable();

  constructor() {}

  showSuccess(message: string) {
    this.showToaster(message, 'success');
  }

  showError(message: string) {
    this.showToaster(message, 'error');
  }

  private showToaster(message: string, type: 'success' | 'error') {
    this.toasterSubject.next({
      message,
      type,
      show: true
    });

    // Auto hide after 3 seconds
    setTimeout(() => {
      this.hideToaster();
    }, 3000);
  }

  hideToaster() {
    this.toasterSubject.next({
      message: '',
      type: 'error',
      show: false
    });
  }
} 