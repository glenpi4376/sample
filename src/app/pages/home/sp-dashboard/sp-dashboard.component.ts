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

@Component({
  selector: 'app-sp-dashboard',
  standalone: true,
  imports: [FooterComponent, CommonModule, FormsModule],
  templateUrl: './sp-dashboard.component.html',
  styleUrl: './sp-dashboard.component.scss'
})
export class SpDashboardComponent implements OnInit {
  uploadingProgress = false;
  dashboardData: DashboardResponse | null = null;
  spconnectionList: ConnectDetail[] = [];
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
       private appComponent: AppComponent
  ){}

  ngOnInit() {
    this.total = this.listOfData.length;
    this.getStakeHolderConnections();
  }

  getStakeHolderConnections() {
    try {
      let payLoad: any = {};
      payLoad.serviceProviderId =localStorage.getItem('user_id');
      payLoad.pageSize = "2";
      payLoad.ContinuationToken = null;
      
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