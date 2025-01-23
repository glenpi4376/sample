
import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { InputControlComponent } from '../../components/input-control-component/input-control-component.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-iw-textbox',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './iw-textbox.component.html',
  styleUrl: './iw-textbox.component.scss'
})
export class IwTextboxComponent 
  extends InputControlComponent<string>
  implements OnInit
{
  override model: string | undefined;

  @ViewChild('item')
  nameref!: ElementRef;
  @Output() textboxEvent = new EventEmitter<string>();
  @Input() valueRequired= true;
  @Input()
  type!: string;
  @Input()
  override placeholder!: string;
  @Input()
  message!: string;
  @Input() override validationMessage: any;
  @Input()
  className!: string;
  @Input()
  iconName!: string;
  @Input()
  id!: string;
  @Input() fieldlabel = '';
  @Input() isSubmitted: boolean=false;
  @Input() override required: boolean=false;
  @Input()
  errorMessage!: string;
  @Input()
  regex!: string;
  @Input()
  minlength!: number;
  @Input() showStar = true;

  placeholdervisible = true;
  passwordIcon!: string;
  showerror = true;
  fullWidth!: string;
  width!: string;
  validation = 'validation';
  iconname!: string;
  placeholderText!: string;
  minlengthstring: string | undefined;
  override ngOnInit(): void {
    super.ngOnInit();
    if (this.type === 'password') {
      this.passwordIcon = 'fas fa-eye-slash';
    }
    this.iconname = this.iconName;
    if (this.minlength) {
      this.minlengthstring = this.minlength.toString();
    }
    if (!this.iconName) {
      this.validation = 'validation-general';
      this.fullWidth = 'fullWidth';
      this.width = 'iconlessWidth';
    }
    if (this.value) {
      this.placeholder = '';
      this.model = this.value;
    }
  }

  textChange(event: any) {
    this.modelChange.emit(event);
  }
  onFocusInput(ev: Event) {
    this.focused.emit(ev);
  }

  onBlurInput(ev: Event) {

    this.blured.emit(ev);
  }

  onEnterInput(ev: Event) {
    this.enterPressed.emit(ev);
  }

  onKeyPress(ev: KeyboardEvent) {
    this.keyPress.emit(ev);
  }
  hideplaceholder(): void {

    this.placeholdervisible = false;
    this.nameref?.nativeElement.focus();
  }
  showplaceholder(event:any): void {
    if (this.model) {
      this.placeholdervisible = false;
    } else {
      this.placeholdervisible = true;
    }
    if(this.valueRequired){
      this.textboxEvent.emit(this.model)
    }
    this.blured.emit(event);
  }
  togglePassword() {
    if (this.passwordIcon === 'fas fa-eye-slash') {
      this.passwordIcon = 'fas fa-eye';
      this.type = 'text';
    } else {
      this.passwordIcon = 'fas fa-eye-slash';
      this.type = 'password';
    }
  }
  override ngOnChanges(changes: SimpleChanges) {
    for (let propertyName in changes) {
      if(propertyName=="value"){
      let value = changes['value'];
      let currentValue = value.currentValue;
      let previousValue = value.previousValue;
      if(currentValue != previousValue)
      {
      this.model = currentValue;
      }
      }
    }
  }
}
