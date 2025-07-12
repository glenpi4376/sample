import { Injectable } from '@angular/core';
//import { ApiBaseUrl } from '../environments/environment';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { catchError, EMPTY, finalize, Observable, throwError } from 'rxjs';
import { RequestPayLoadFormat } from './common-service-layer.service';
import { Config } from '../app/pages/admin/config/config';

@Injectable({
  providedIn: 'root'
})
export class HttpLayerService {
  [x: string]: any;
public currentRequest: any;
  constructor(public http: HttpClient) { }
  handleResponse(observable: Observable<any>, request?: any, url?: string): Observable<any> {
    try {
      return observable.pipe(
        catchError((err) => {
          // Handle 401 Unauthorized Error
          if (err.status === 401) {
            console.log(url, request);
  
            // if (this.session.api.session.get('refresh')) {
            //   if (request?.loader) {
            //     this.hideLoader();
            //   }
  
            //   setTimeout(() => {
            //     // Optionally refresh the page or take other actions
            //     // window.location.reload();
            //   }, 1000);
            // } else {
            //   if (request?.loader) {
            //     this.toast.error(environment.sessionInvalidMessage, '', { timeOut: 3000 });
            //   }
  
            //   setTimeout(() => {
            //     this.logout();
            //   }, 1000);
            // }
          }
          // Handle other errors (excluding 420)
          else if (err.status !== 420) {
            if (request?.loader) {
              // this.sharedService.handleHttpErrorResponse(err);
            }
          }
  
          // Propagate the error by rethrowing it
          return throwError(err);
        }),
        finalize(() => {
          const d1 = new Date();
          Config.CONSTANTS.LAST_API_CALL_TIME = d1.getTime();
  
          if (request?.api) {
            // this.session.api.session.save(request.api + Math.random(), d1.getTime() / 1000);
  
            // Handle special case for REFRESH_SESSION
            // if (request.api === 'REFRESH_SESSION') {
            //   setTimeout(() => {
            //     this.session.api.session.remove('refresh');
            //   }, 10000);
            // }
          }
  
          // Hide the loader if present
          if (request?.loader) {
           // this.hideLoader();
          }
        })
      );
    } catch (e) {
      console.log('Error in handleResponse:', e);
      return EMPTY;
    }
  }
  get(url: string, request: RequestPayLoadFormat): Observable<any> {
    try {
      // Show loader if requested
      if (request.loader) {
       // this.showLoader();
      }

      // Use headers from request.options if present, else default
      let headerJson: any = request.options ? request.options : {
        Accept: 'application/json'
      };
      headerJson = { ...headerJson };
      const headerOptions = {
        headers: new HttpHeaders(headerJson)
      };

      // Make GET request and handle the response
      return this.handleResponse(this.http.get(url, headerOptions), request, url).pipe(
        finalize(() => {}));
    } catch(error) {
      return EMPTY;
    }
  }
postFile(url:any, request: RequestPayLoadFormat): Observable<any> {
  /**
   * With header 'Content-Type': 'multipart/form-data' file was not getting in BE
   */
  // const headerJson = {
  //     Accept: 'application/json',
  // };
  let headerJson: any = request.options ? request.options : {
      Accept: 'application/json'
  };
  // headerJson = { ...headerJson, ...this.getUserInfo() }
  headerJson = { ...headerJson}
  // if (this.session.api.local.get(Config.ID_TOKEN)) {
  //     headerJson.idtoken = this.session.api.local.get(Config.ID_TOKEN);
  // }
  // if (this.session.api.local.get(Config.ACCESS_TOKEN)) {
  //     headerJson.accesstoken = this.session.api.local.get(Config.ACCESS_TOKEN);
  // }
  // if (this.session.api.local.get(Config.USER_IDENTIFIER)) {
  //     headerJson.userid = this.session.api.local.get(Config.USER_IDENTIFIER);
  // }
  // if (this.session.api.local.get(Config.USER_ROLE)) {
  //     headerJson.roleid = this.session.api.local.get(Config.USER_ROLE);
  // }
  // if (this.session.api.local.get(Config.PAGE_ID)) {
  //     headerJson.pageid = this.session.api.local.get(Config.PAGE_ID);
  // }
  // const headersConfig = new HttpHeaders(headerJson);
  // const paramsConfig = request.params ?
  //     new HttpParams({ fromObject: JSON.parse(JSON.stringify(request.params)) }) : undefined;
  // const requestOptions = {
  //     headers: headersConfig,
  //     params: paramsConfig
  // };
  const headerOptions = { headers: new HttpHeaders(headerJson) };
  try {
      
      if (request.loader) {
          // this.showLoader();
      }
      if (request.payLoad) {
          request.formData.set('metaData', JSON.stringify(request.payLoad));
      }
      // request.formData.set('userName', localStorage.getItem('UserName'));
      // request.formData.set('userId', localStorage.getItem('UserId'));
      return this.handleResponse(this.http.post(
          url, request.formData, headerOptions), request, url).pipe(finalize(() => {
          }));
  } catch (error) {
      console.log(error);
      return EMPTY;
      // throw 500;
  }
}
post(url: string, request: RequestPayLoadFormat): Observable<any> {
  // Convert request payload to JSON and make a copy of the request
  request = JSON.parse(JSON.stringify(request));

  // Store current request
  this.currentRequest = request;

  try {
    // Show loader if specified in the request
    if (request.loader) {
     // this.showLoader();
    }

    // Check if the API is 'REFRESH_SESSION' and save it to the session if true
    if (request.api === 'REFRESH_SESSION') {
     // this.session.api.session.save('refresh', true);
    }

    // If request has no payload, initialize it as an empty object
    if (!request.payLoad) {
      request.payLoad = {};
    }

    // Set headers, merging with any user info headers if available
    let headerJson: any = request.options ? request.options : {
      'Content-Type': 'application/json'
    };
    // headerJson = { ...headerJson, ...this.getUserInfo() };
    headerJson = { ...headerJson};

    // Add request start time to headers
    headerJson.requestStartTime = String(new Date().getTime() / 1000);

    // Create HttpHeaders with the header configuration
    const headersConfig = new HttpHeaders(headerJson);

    // Configure params if available
    const paramsConfig = request.params ? 
      new HttpParams({ fromObject: JSON.parse(JSON.stringify(request.params)) }) : 
      undefined;

    // Configure request options with headers and params
    const requestOptions: any = {
      headers: headersConfig,
      params: paramsConfig
    };
    // Support responseType: 'text' if specified in request.options
    if ((request.options as any) && (request.options as any)['responseType']) {
      requestOptions.responseType = (request.options as any)['responseType'];
    }

    // Set the request body
    const body = request.payLoad;

    // Handle the HTTP POST request and response
    return this.handleResponse(this.http.post(url, body, requestOptions), request, url)
      .pipe(finalize(() => {
        // Finalize action after the request completes
      }));

  } catch (error) {
    console.log(error);  // Handle and log the error
    return EMPTY;
  }
}
delete(url: string, request: RequestPayLoadFormat): Observable<any> {
  try {
    let headerJson: any = request.options ? request.options : {
      Accept: 'application/json'
    };
    headerJson = { ...headerJson };
    const headerOptions = {
      headers: new HttpHeaders(headerJson)
    };

    // If you need to send a body with DELETE (not always supported by all backends)
    let options: any = headerOptions;
    if (request.payLoad) {
      options.body = request.payLoad;
    }

    return this.handleResponse(this.http.delete(url, options), request, url).pipe(
      finalize(() => {})
    );
  } catch (error) {
    return EMPTY;
  }
}
getUserInfo(){}
}
  
