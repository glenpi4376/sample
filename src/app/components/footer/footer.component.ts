import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AppComponent } from '../../app.component';
import { SharedStateService } from '../../services/shared-state.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  constructor(private router: Router, private appComponent: AppComponent, private sharedState: SharedStateService) {

  }
  gotoMyfav(){
    //  if(localStorage.getItem("isLoggedin")=="true")
    //  {
      this.router.navigate(['/home/my-favourites']);
    //  }else{
      
    //  }
    }
    gotoMyConn(){
      // if(localStorage.getItem("isLoggedin")=="true")
      // //   {
      this.router.navigate(['/home/my-connections']);
        // }
    }
    

} 