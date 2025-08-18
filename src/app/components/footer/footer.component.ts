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
    onPrivacyPolicyClick(){
       const urlTree = this.router.createUrlTree(['/privacy_policy']);
  const url = window.location.origin + this.router.serializeUrl(urlTree);
  window.open(url, '_blank');
    }
    gotoMyConn(){
      // if(localStorage.getItem("isLoggedin")=="true")
      // //   {
      this.router.navigate(['/home/my-connections']);
        // }
    }
    
    openAboutUs() {
      // Open About Us page in a new window/tab
      window.open('http://inweaver.com/about-us/', '_blank');
    }

    openInstagram() {
      // Open Instagram page in a new window/tab
      window.open('https://www.instagram.com/inweaver_/#', '_blank');
    }

    openFacebook() {
      // Open Facebook page in a new window/tab
      window.open('https://www.facebook.com/people/Inweaver/61563449617226/?mibextid=ZbWKwL', '_blank');
    }

    openLinkedIn() {
      // Open LinkedIn page in a new window/tab
      window.open('https://www.linkedin.com/company/in-weaver/about/?viewAsMember=true', '_blank');
    }

    openYouTube() {
      // Open YouTube page in a new window/tab
      window.open('https://www.youtube.com/@Inweaver-in', '_blank');
    }

    openTwitter() {
      // Open Twitter page in a new window/tab (placeholder for future use)
      // window.open('https://twitter.com/inweaver', '_blank');
    }
    

} 