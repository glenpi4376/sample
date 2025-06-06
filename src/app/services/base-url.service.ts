import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BaseUrlService {
  private baseUrl: string;

  constructor() {
    // Get the base URL from environment or use window.location.origin
    this.baseUrl = environment.baseUrl || window.location.origin;
  }

  getBaseUrl(): string {
    return this.baseUrl;
  }

  getAssetUrl(path: string): string {
    // Remove any leading slashes from the path
    const cleanPath = path.replace(/^\/+/, '');
    return `${this.baseUrl}/assets/${cleanPath}`;
  }
} 