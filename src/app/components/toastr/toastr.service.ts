import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import {ToasterState } from './toastr-state'

@Injectable({
  providedIn: 'root'
})
export class ToastrService {
  private loaderSubject= new Subject<ToasterState>();
  public loadState= this.loaderSubject.asObservable();
  [x: string]: any;

  constructor() { }
  toast(Type:string,Title:string,Body:string,Close:boolean,time_out?:number){
    this.loaderSubject.next(<ToasterState>{
      type:Type,
      title:Title,
      body:Body,
      close:Close?Close:true,
      timeOut:time_out?time_out:-1
    })

  }
}
