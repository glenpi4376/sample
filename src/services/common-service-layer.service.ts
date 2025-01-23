import { Injectable } from '@angular/core';
import { HttpLayerService } from './http-layer.service';
import { EMPTY, map, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { ToastrService } from '../app/components/toastr/toastr.service';
import { Config } from '../app/pages/admin/config/config';
import { environment } from '../environments/environment';

export class RequestPayLoadFormat{
  api!: string;
  payLoad?:object;
  method!: 'post' | 'get' | 'postFile';
  loader?:boolean;
  type!: 'API' | 'JSON';
  paramVal?:string;
  hideErrorMessage?:boolean;
  options?:object;
  params?:object;
  formData?:any;
  loadURL?:any;
}
@Injectable({
  providedIn: 'root'
})
export class CommonServiceLayerService {
  constructor(
    private http: HttpLayerService,
    private router: Router,
   // public sharedService: SharedService,
    private toast: ToastrService
  ) {}
  
  API_REQUEST(request: RequestPayLoadFormat): Observable<any> {
    try {
      
      let URL = request.loadURL ? request.loadURL : Config[request.type][request.api];
    
    if(request.paramVal){
      URL=URL+request.paramVal
    }
      return this.http[request.method](URL, request).pipe(
        map((res: any) => {
          if (res.status === 401) {
            // Handle unauthorized access (401)
            // Handle unauthorized access (401)
            this.toast['error'](environment.sessionInValidMessage, res.statusText, { timeOut: 3000 });
            this.logout();
            return EMPTY;
          } else {
            // Return response for other statuses
            
            return res;
          }
        })
      );
    } catch (error) {
      // Handle internal errors
      // this.sharedService.internalCodeError();
      return EMPTY;
    }
  }



  public logout(): void {
    
    localStorage.clear();
    sessionStorage.clear();
    this.router.navigateByUrl('/home', { skipLocationChange: true }).then(() => {
      this.router.navigate(['/home']);
  
  })}
}