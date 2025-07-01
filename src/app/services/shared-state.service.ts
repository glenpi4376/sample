import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SharedStateService {
  private showFooterSubject = new BehaviorSubject<boolean>(false);
  showFooter$ = this.showFooterSubject.asObservable();

  setShowFooter(value: boolean) {
    this.showFooterSubject.next(value);
  }
} 