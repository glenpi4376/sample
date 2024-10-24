import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-iw-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './iw-button.component.html',
  styleUrl: './iw-button.component.scss'
})
export class IwButtonComponent {
  @Input()  buttonThickness='thick-button';
  @Input()  buttonHeight='small';
  @Input() buttonLabel="15 Lakh  - 20 Lakh";
  @Input() beforeImg='../../../assets/images/Filter.png';
  @Input() afterImg='';
  img="src/app/assets/images/Filter.png"
}
