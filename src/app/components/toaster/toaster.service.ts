import { Injectable, TemplateRef } from '@angular/core';

export interface Toast {
  template: TemplateRef<any> | string;
  classname?: string;
  delay?: number;
}

@Injectable({
  providedIn: 'root',
})
export class ToasterService {
  toasts: Toast[] = [];

  show(textOrTpl: string | TemplateRef<any>, options: Partial<Toast> = {}) {
    const toast: Toast = {
      template: textOrTpl,
      ...options, // Spread the options (classname, delay, etc.)
    };
    this.toasts.push(toast);
  }

  remove(toast: Toast) {
    this.toasts = this.toasts.filter(t => t !== toast);
  }

  clear() {
    this.toasts.splice(0, this.toasts.length);
  }
}
