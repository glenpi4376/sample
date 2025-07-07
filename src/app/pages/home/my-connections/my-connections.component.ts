import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';
import { AppComponent } from '../../../app.component';
import { FormBuilder } from '@angular/forms';
import { FooterComponent } from '../../../components/footer/footer.component';
@Component({
  selector: 'app-my-connections',
  standalone: true,
  imports: [FooterComponent],
  templateUrl: './my-connections.component.html',
  styleUrl: './my-connections.component.scss'
})
export class MyConnectionsComponent {
  connectionList: any[]=[];
  constructor(
    private router: Router,
    private http: CommonServiceLayerService,
    private cdr: ChangeDetectorRef,
    private overlayService: CommonServiceLayerService,
    private appComponent: AppComponent,
    private fb: FormBuilder
  ){}
  ngOnInit(): void {
    this.getConnections()
  }
  getConnections() {
    
    try {
      let payLoad: any = {};
      
      const request: RequestPayLoadFormat = {
        api: 'GET_CONNECTIONS',
        method: 'get',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false,
        requiresAuth: localStorage.getItem("isLoggedin")=="true" // Set to true if authentication is required
      };
   
      console.log('Request before API_REQUEST:', request);
      this.http.API_REQUEST(request).subscribe((response: any) => {
       if(response){
        let dataList:any[]=[]
        console.log(response)
      
        this.connectionList=response
        console.log(this.connectionList)
       }
      })
    } catch (error) { console.error(error) }
  }

}
