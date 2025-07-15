import { ChangeDetectorRef, Component, AfterViewInit, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { Router } from '@angular/router';
import { CommonServiceLayerService, RequestPayLoadFormat } from '../../../../services/common-service-layer.service';
import { AppComponent } from '../../../app.component';
import { FormBuilder } from '@angular/forms';
import { FooterComponent } from '../../../components/footer/footer.component';
import Swiper from 'swiper';
import { CommonModule } from '@angular/common';
// @ts-ignore
Swiper.use([Swiper.Navigation, Swiper.Pagination]);
@Component({
  selector: 'app-my-connections',
  standalone: true,
  imports: [FooterComponent,CommonModule],
  templateUrl: './my-connections.component.html',
  styleUrl: './my-connections.component.scss'
})
export class MyConnectionsComponent implements AfterViewInit {
  @ViewChildren('swiperRef') swiperElements!: QueryList<ElementRef>;
  swiperInstances: Swiper[] = [];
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
  ngAfterViewInit() {
    this.cdr.detectChanges();
    this.initSwipers();
  }
  private lastSwiperCount = 0;
  ngAfterViewChecked() {
    const currentCount = this.swiperElements.length;
    if (currentCount !== this.lastSwiperCount) {
      this.lastSwiperCount = currentCount;
      this.initSwipers();
    }
  }
  initSwipers() {
    // Destroy any previous instances
    this.swiperInstances.forEach(instance => instance.destroy(true, true));
    this.swiperInstances = [];

    setTimeout(() => {
      this.swiperElements.forEach((swiperRef: ElementRef) => {
        const el = swiperRef.nativeElement as HTMLElement;
        const paginationEl = el.querySelector('.swiper-pagination');
        const nextEl = el.querySelector('.swiper-button-next');
        const prevEl = el.querySelector('.swiper-button-prev');

        const instance = new Swiper(el, {
          slidesPerView: 1,
          spaceBetween: 10,
          loop: true,
          navigation: {
            nextEl: nextEl as HTMLElement,
            prevEl: prevEl as HTMLElement
          },
          pagination: {
            el: paginationEl as HTMLElement,
            clickable: true
          }
        });

        this.swiperInstances.push(instance);
      });
    }, 100);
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
