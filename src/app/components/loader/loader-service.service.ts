import { Injectable } from '@angular/core';
import { LoaderState } from './loader-state';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderServiceService {
  // Subject to hold the loader state
  private loaderSubject = new Subject<LoaderState>();

  // Observable to allow components to subscribe to loader state changes
  public loaderState = this.loaderSubject.asObservable();

  constructor() {}

  // Method to show the loader
  show() {
    this.loaderSubject.next({ show: true });
  }

  // Method to hide the loader
  hide() {
    this.loaderSubject.next({ show: false });
  }
   private toastSubject = new Subject<{ message: string; type: string }>();
  toast$ = this.toastSubject.asObservable();

  triggerToast(message: string, type: string) {
    this.toastSubject.next({ message, type });
  }
}
