import { Injectable, TemplateRef } from '@angular/core';
import { HttpLayerService } from './http-layer.service';
import { BehaviorSubject, EMPTY, map, Observable, Subject, finalize, tap, catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { ToastrService } from '../app/components/toastr/toastr.service';
import { Config } from '../app/pages/admin/config/config';
import { environment } from '../environments/environment';
import { LoaderServiceService } from '../app/components/loader/loader-service.service';

export class RequestPayLoadFormat{
  api!: string;
  payLoad?:object;
  method!: 'post' | 'get' | 'postFile'| 'delete';
  loader?:boolean;
  type!: 'API' | 'JSON';
  paramVal?:string;
  hideErrorMessage?:boolean;
  options?:object;
  params?:object;
  formData?:any;
  loadURL?:any;
  requiresAuth?: boolean = true; // Default to true, can be overridden
}
interface OverlayContent {
  header: String;
  body: TemplateRef<any>;
  footer?: TemplateRef<any>;
}

@Injectable({
  providedIn: 'root'
})
export class CommonServiceLayerService {
  constructor(
    private http: HttpLayerService,
    private router: Router,
    // public sharedService: SharedService,
    private toast: ToastrService,
    private loaderService:LoaderServiceService
  ) {}

  // Use BehaviorSubject for state management, initializing with null
  private header = new BehaviorSubject<String | null>(null);
  private body = new BehaviorSubject<TemplateRef<any> | null>(null);
  private footer = new BehaviorSubject<TemplateRef<any> | null>(null);
  private panelClass = new BehaviorSubject<String | null>(null);

  header$ = this.header.asObservable();
  body$ = this.body.asObservable();
  footer$ = this.footer.asObservable();
  panelClass$ = this.panelClass.asObservable();

  setOverlayTemplates({
    header,
    body,
    footer,
    panelClass
  }: {
    header?: String| null;
    body?: TemplateRef<any>| null;
    footer?: TemplateRef<any>| null;
    panelClass?:String| null;
  }) {
    // The previous bug was here. We should always emit a value, even if it's null,
    // to clear the previous state. The `if (header)` check was preventing this.
    // By simply calling `next`, we correctly handle null, undefined, or an empty string.
    this.header.next(header || null);
    this.body.next(body || null);
    this.footer.next(footer || null);
    this.panelClass.next(panelClass || null);
  }

  // NOTE: The rest of the service methods remain unchanged from your original code.
  // It's good practice to keep them for context, but the fix is in setOverlayTemplates.

  private contentSource = new BehaviorSubject<OverlayContent | null>(null);
  content$ = this.contentSource.asObservable();

  openOverlay(content: OverlayContent) {
    this.contentSource.next(content);
  }

  closeOverlay() {
    this.contentSource.next(null);
  }

  API_REQUEST(request: RequestPayLoadFormat): Observable<any> {
    
    try {
      let URL = request.loadURL ? request.loadURL : Config[request.type][request.api];
      this.loaderService.show()
      if(request.paramVal){
        URL=URL+request.paramVal
      }
      // Add Authorization header if requiresAuth is true
      if (request.requiresAuth !== false) {
        const token = localStorage.getItem('access_token');
        if (token) {
          if (!request.options) request.options = {};
          request.options = {
            ...request.options,
            Authorization: `Bearer ${token}`
          };
        }
      }
      return this.http[request.method](URL, request).pipe(
        tap((res: any) => {
          
          // This only runs for successful responses (2xx)
          if (res && res.status) {
            console.log('API response status:', res.status);
          }
        }),
        map((res: any) => {
          
          // This only runs for successful responses (2xx)
          return res;
        }),
        catchError((error) => {
          
          // This runs for HTTP errors (like 401, 500, etc.)
          if (error.status === 401) {
            console.log('Caught 401 Unauthorized:', error);
            this.loaderService.hide();
            // Throw a custom error for 401, handle logout/navigation in component
            return throwError(() => ({ status: 401, message: 'Unauthorized', original: error }));
          } else {
            this.loaderService.hide();
            let errObj: any = error && error.error !== undefined ? error.error : error;
            if (typeof errObj === 'string') {
              try {
                errObj = JSON.parse(errObj);
              } catch (e) {
                errObj = { message: errObj, statusCode: error.status || 400 };
              }
            } else if (!errObj || typeof errObj !== 'object') {
              errObj = { message: 'Unknown error', statusCode: error.status || 400 };
            }
            // Attach statusCode if missing
            if (!errObj.statusCode && error.status) {
              errObj.statusCode = error.status;
            }
            return throwError(() => errObj);
          }
        }),
        finalize(() => {
          // This always runs at the end
          this.loaderService.hide();
        })
      );
    } catch (error) {
      
      
      this.loaderService.hide();
      return EMPTY;
    }
  }

  public logout(): void {
    
    localStorage.clear();
    sessionStorage.clear();
    this.router.navigateByUrl('/mobile-signin/signin', { skipLocationChange: true }).then(() => {
      this.router.navigate(['/mobile-signin/signin']);
  
  })}
}
