import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-iw-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './iw-button.component.html',
  styleUrl: './iw-button.component.scss'
})
export class IwButtonComponent {
  @Input()  buttonThickness='thick-button';
  @Input()  buttonWidth='small';
  @Input() buttonLabel="15 Lakh  - 20 Lakh";
  @Input() beforeImg='../../../assets/images/Filter.png';
  @Input() afterImg='';
  @Input() type='button';
  @Input() btnSize :string | undefined;
  @Input() disabledButton :string | undefined;
  @Input() className = 'primary';
  @Input() btnShadowHide:string="btnShadowHide";
  img="src/app/assets/images/Filter.png"
  @Output() onClick = new EventEmitter<any>();
  onClickButton(e: Event) {
    this.onClick.emit(e);
  }
}
