import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'inweaver-ui';
  constructor(private router: Router){
  
    console.log(localStorage.getItem('access_token'))
    if(!localStorage.getItem('access_token')){
    this.router.navigate(['/home']);
    }
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        window.scrollTo(0, 0); // Scroll to top
      }
    });
  }
  ngOnInit() {
    
    if (!localStorage.getItem('access_token')) {
      localStorage.setItem('access_token', 'false');
      this.router.navigateByUrl('/home');
    }
  }
}
