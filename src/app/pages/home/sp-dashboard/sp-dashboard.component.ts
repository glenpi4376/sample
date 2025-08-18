// sp-dashboard.component.ts
import { Component, OnInit, TemplateRef } from '@angular/core';
import { FooterComponent } from '../../../components/footer/footer.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Config } from '../../admin/config/config';
import { CommonServiceLayerService ,RequestPayLoadFormat} from '../../../../services/common-service-layer.service';
import { AppComponent } from '../../../app.component';

interface ConnectDetail {
  id: string;
  connectId: string;
  requestedDate: string;
  requestedTime: string;
  projectLocation: string;
  projectType: string;
  projectName: string;
  budget: string;
  connectStatusId: number;
  connectStatus: string;
}

interface StatusCounts {
  totalLeads: number;
  openLeads: number;
  wonProjects: number;
  winRate: number;
}

interface DashboardResponse {
  statusCounts: StatusCounts;
  connectDetails: ConnectDetail[];
  continuationToken: string | null;
}

interface ColumnItem {
  name: string;
  key: string;
  width: string;
  sortDirections: string[];
  showSort: boolean;
  showFilter: boolean;
  dropdownName: string | null;
  filterId: string | null;
  fixed: 'left' | 'right' | null;
}

interface DataItem {
  id: number;
  afl: string;
  col2: string;
  col3: string;
}
interface RegretReason {
  id: number;
  label: string;
  selected: boolean;
  value: string;
}
@Component({
  selector: 'app-sp-dashboard',
  standalone: true,
  imports: [FooterComponent, CommonModule, FormsModule],
  templateUrl: './sp-dashboard.component.html',
  styleUrl: './sp-dashboard.component.scss'
})
export class SpDashboardComponent implements OnInit {
  regretEvent:any;
  regretReasonSelected=''
   regretReasonList: RegretReason[] = [];
  uploadingProgress = false;
  dashboardData: DashboardResponse | null = null;
  spconnectionList: any[] = [];
  statusCounts: StatusCounts | null = null;
  continuationToken: string | null = null;
  // Pagination properties
  pageIndex = 1;
  pageSize = 10;
  total = 0;
  
  // This is the correct data structure for your columns, with `fixed` as a string.
  listOfColumns: any[] = [
    {
      name: "afl",
      key: "afl",
      width: "100px",
      sortDirections: ["ascend", "descend"],
      showSort: true,
      showFilter: false,
      sortOrder:null,
      dropdownName: null,
      filterId: null,
      fixed: 'left'
    },
    {
      name: "col2",
      key: "col2",
      width: "100px",
      sortDirections: ["ascend", "descend"],
      showSort: false,
      sortOrder:null,
      showFilter: false,
      dropdownName: null,
      filterId: null,
      fixed: null
    },
    {
      name: "col3",
      key: "col3",
      width: "100px",
      sortOrder:null,
      sortDirections: ["ascend", "descend"],
      showSort: false,
      showFilter: false,
      dropdownName: null,
      filterId: null,
      fixed: 'right'
    },
  ];

  listOfData: any[] = [
    { id: 1, afl: 'aaa', col2: 'Data2', col3: 'Data3' },
    { id: 2, afl: 'bbb', col2: 'bbb', col3: 'hhh' },
    { id: 3, afl: 'ccc', col2: 'Data2', col3: 'Data3' },
    { id: 4, afl: 'bbb', col2: 'Data2', col3: 'Data3' },
    { id: 5, afl: 'eee', col2: 'Data2', col3: 'Data3' },
  ];

  constructor(private http:CommonServiceLayerService,
      private overlayService: CommonServiceLayerService ,
       private appComponent: AppComponent,
         private commonService: CommonServiceLayerService ,
  ){}

  ngOnInit() {
    this.total = this.listOfData.length;
    this.getStakeHolderConnections();
    this.getRegretList()
  }
 openRegretModal(body: TemplateRef<any>,footer: TemplateRef<any>,header:string,event:any,index:any) {
this.regretEvent=event
   
      this.overlayService.setOverlayTemplates({
      body,
      footer,
      header,
      panelClass: "overlay-content-width-lg-800"
    });

      this.appComponent.openModal(this.appComponent.shareModal);
    }
  getStakeHolderConnections() {
    try {
      let payLoad: any = {};
      payLoad.serviceProviderId =localStorage.getItem('user_id');
      payLoad.pageSize = "2";
      payLoad.ContinuationToken = this.continuationToken;
      
      const request: RequestPayLoadFormat = {
        loadURL: Config.BASE_POINT_API + 'Stakeholder/Dashboard/' + localStorage.getItem('user_id'),
        method: 'get',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false,
        api: ''
      };
     
      console.log('Request before API_REQUEST:', request);
      this.http.API_REQUEST(request).subscribe((response: any) => {
        if(response) {
          console.log('Dashboard Response:', response);
          this.dashboardData = response;
          this.spconnectionList = response.connectDetails || [];
          this.statusCounts = response.statusCounts;
          this.total = response.connectDetails.length;
      this.continuationToken = response.continuationToken;
        }
      })
    } catch (error) { 
      console.error(error) 
    }
  }
 getStakeHolderConnections1() {
    try {
      let payLoad: any = {};
      payLoad.serviceProviderId =localStorage.getItem('user_id');
      payLoad.pageSize = "2";
      payLoad.ContinuationToken = this.continuationToken;
    payLoad = {
  stakeHolderTypeId: localStorage.getItem('user_id'),
  continuationToken: this.continuationToken,
  budget: [
  ],
  zipCode: "",
  experience: [
  ],
  style: [
  ],
  projectType: [
  ],
  rating: [
    
  ],
  area: [
  ]
}
      
      const request: RequestPayLoadFormat = {
        loadURL: Config.BASE_POINT_API + 'Stakeholder/Dashboard/' + localStorage.getItem('user_id'),
        method: 'get',
        type: 'API',
        loader: true,
        payLoad: payLoad,
        hideErrorMessage: false,
        api: ''
      };
     
      console.log('Request before API_REQUEST:', request);
      this.http.API_REQUEST(request).subscribe((response: DashboardResponse) => {
        if(response) {
          console.log('Dashboard Response:', response);
          this.dashboardData = response;
          this.spconnectionList = response.connectDetails || [];
          this.statusCounts = response.statusCounts;
          this.total = this.spconnectionList.length;
        }
      })
    } catch (error) { 
      console.error(error) 
    }
  }
  getRegretList(){
      let listData: RegretReason[] = [];
      this.regretReasonList=listData;
      this.regretReasonList=[
   //     { id: 1,
  // label: "Project ",
  // selected: false,
  // value: "Project too far"},
  // { id: 2,
  // label: "Project too far",
  // selected: false,
  // value: "Project too far"},
  // { id: 3,
  // label: "Project too far",
  // selected: false,
  // value: "Project too far"},
{ id: 1,
  value: "reason1",
  selected: false,
  label: "Thank you for reaching out and connecting with us. At the moment, we are at full capacity and unfortunately unable to take up new projects. We truly appreciate your interest and hope to have the opportunity to collaborate in the future."},
  { id: 2,
  value: "reason2",
  selected: false,
  label: "Thank you for reaching out and connecting with us. We regret to inform you that your project location falls outside our current service area, and therefore we will not be able to take up the project at this time. We truly appreciate your interest and hope to expand our services to your region in the future."},
  { id: 3,
  value: "reason3",
  selected: false,
  label: "Thank you for reaching out and connecting with us. We regret to inform you that the tentative budget mentioned falls below our minimum project value range, and therefore we will not be able to take up your project at this stage. We truly appreciate your interest and would be happy to reconnect in the future should your requirements align with our services."},

      ]
  }
  onCheckboxChange(event:any,selectedindex:any){
    
    console.log(event)
    console.log(selectedindex)
    this.regretReasonList.forEach((item, index) => {
    item.selected = index === selectedindex;
  });
  this.regretReasonSelected=event.label
  }
  onRegret(event:any){

this.regretEvent=event;
  }
  submitRegretReason(){
    
      this.onActionClick('regret',this.regretEvent,this.regretReasonSelected)
  }
  closeModal(){}
  onActionClick(type:any,event:any,remark:any){
    
    console.log(event)
    console.log(type)
      try {
      let payLoad: any = {};
      payLoad.stakeHolderId=localStorage.getItem('user_id');
  payLoad.id=event.id,
payLoad.connectId= event.connectId,
payLoad.connectRequestedUserId=event.requestedUserId,
 payLoad.remarks=remark,
payLoad.newConnectionStatus=(type=='accept'?'Accepted':'Regretted')

      
      const request: RequestPayLoadFormat = {
        api:'GET_STAKEHOLDER_ACTION',
        method: 'postFile',
        type: 'API',
        loader: true,
        formData: payLoad,
        hideErrorMessage: false,
        requiresAuth: localStorage.getItem("isLoggedin")=="true" // Set to true if authentication is required
       };
     
      console.log('Request before API_REQUEST:', request);
      this.http.API_REQUEST(request).subscribe((response: any) => {
        if(response) {
          console.log('Dashboard Response:', response);
          this.dashboardData = response;
          this.spconnectionList = response.connectDetails || [];
          this.statusCounts = response.statusCounts;
          this.total = response.connectDetails.length;
      this.continuationToken = response.continuationToken;
        }
      })
    } catch (error) { 
      console.error(error) 
    }
  }
  onOTPOverlatOpen(body: TemplateRef<any>, footer: TemplateRef<any>, header: string, index: any, stakeHolderId: any, isCardFav: any) {
 
      this.overlayService.setOverlayTemplates({
        body,
        footer,
        header,
        panelClass: "overlay-content-width-lg"
      });
  
  
  // if(this.isMultiSelect){
  //   this.selectedCards.forEach((item)=>{
  
  //     this.selectedCardIds.push(item.id)
  //   })
  // }else{
  // this.selectedStakeholder
  //     this.selectedCardIds.push(stakeHolderId);
  //   }
      // Let app.component handle actually displaying the overlay
      document.body.style.overflow = 'hidden';
      
      // Use the injected appComponent to open the side overlay
    
      this.appComponent.openSideOverlay();
  
    }
  onQueryParamsChange(params: any) {
    console.log('Query params changed:', params);
    const { pageIndex, pageSize, sort, filter } = params;
    
    // Update pagination properties
    this.pageIndex = pageIndex;
    this.pageSize = pageSize;
    
    // Handle sorting and filtering here
    console.log('Page Index:', pageIndex);
    console.log('Page Size:', pageSize);
    console.log('Sort:', sort);
    console.log('Filter:', filter);
  }

  acceptConnect(item: ConnectDetail) {
    console.log('Accepting connect:', item.connectId);
    // Implement accept logic here
    // Update the status in the backend
  }

  regretConnect(item: ConnectDetail) {
    console.log('Regretting connect:', item.connectId);
    // Implement regret logic here
    // Update the status in the backend
  }
}