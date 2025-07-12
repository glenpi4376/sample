import { Injectable, TemplateRef } from '@angular/core';
import { HttpLayerService } from './http-layer.service';
import { BehaviorSubject, EMPTY, map, Observable, Subject, finalize, tap, catchError } from 'rxjs';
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
    private header = new Subject<String>();
  private body = new Subject<TemplateRef<any>>();
  private footer = new Subject<TemplateRef<any>>();
  private panelClass = new Subject<String>();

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
    header?: String;
    body?: TemplateRef<any>;
    footer?: TemplateRef<any>;
    panelClass?:String;
  }) {
    if (header) this.header.next(header);
    if (body) this.body.next(body);
    if (footer) this.footer.next(footer);
    if (panelClass) this.panelClass.next(panelClass);
  }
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
            //this.toast['error'](environment.sessionInValidMessage, error.statusText, { timeOut: 3000 });
            this.logout();
          } else {
            console.error('API error:', error);
          }
          this.loaderService.hide();
          return EMPTY; // or throwError(error) if you want to propagate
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