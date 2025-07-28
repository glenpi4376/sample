import { Component } from '@angular/core';
import { FooterComponent } from '../../../components/footer/footer.component';

@Component({
  selector: 'app-sp-dashboard',
  standalone: true,
  imports: [FooterComponent],
  templateUrl: './sp-dashboard.component.html',
  styleUrl: './sp-dashboard.component.scss'
})
export class SpDashboardComponent {

}
