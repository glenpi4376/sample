import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IwInputGroupComponent } from '../iw-input-group/iw-input-group.component';
import { NgSelectModule } from '@ng-select/ng-select';
// import { InputControlComponent } from 'src/lib/base/input-control/input-control.component';

@Component({
  selector: 'app-iw-phone-number',
  standalone: true,
  imports: [  CommonModule,
    FormsModule,
    ReactiveFormsModule,IwInputGroupComponent,NgSelectModule],
  templateUrl: './iw-phone-number.component.html',
  styleUrl: './iw-phone-number.component.scss'
})
export class IwPhoneNumberComponent
implements OnInit {
  

  @Output() modelChange = new EventEmitter();
  @Input() tabIndex = 0;
  @Input() autoFocus = false;
  @Input()
  required = false;
  @Input()
  disabled = false;
  @Input()
  readonly = false;
  @Input()
  isValid!: string;
  @Input()
  isReadonly = false;


  @Input()
  label!: string;
  @Input()
  placeholder!: string;
  @Input()
  validationMessage!: string;
  @Input()
  warningMessage!: string;
  @Input()
  helpText!: string;
  @Input() size:any = '';


  @Output() clicked: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() focused: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() blured: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() enterPressed: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() keyPress: EventEmitter<KeyboardEvent> = new EventEmitter<KeyboardEvent>();

model!: string;
@ViewChild('itemref') nameref!: ElementRef;
@ViewChild('itemcoderef') coderef!: ElementRef;
type = 'number';
@Input() value!: string ;
  @Input()
  message!: string;
@Input() className!: string;
@Input() iconName!: string;
@Input() id!: string;
@Input() fieldlabel = '';
@Input() isSubmitted: boolean=false;
@Input() regex!: string;
@Input() @Input() minlength = 10;
@Input() maxlength = 10;
 
placeholdervisible = true;
showerror = true;
iconname!: string;
placeholderText!: string;
minlengthstring = this.minlength.toString();
ngOnInit(): void {
  this.iconname = this.iconName;
}
limitInputLength(event: Event): void {
  const inputElement = event.target as HTMLInputElement;
  if (inputElement.value.length > 2) {
    inputElement.value = inputElement.value.slice(0, 2); // Limit to 2 characters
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
  this.nameref.nativeElement.focus();
}
codehideplaceholder(): void {
  this.placeholdervisible = false;
  this.coderef.nativeElement.focus();
}
codeshowplaceholder(): void {
  if (this.model) {
    this.placeholdervisible = false;
  } else {
    this.placeholdervisible = true;
  }
}
showplaceholder(): void {
  if (this.model) {
    this.placeholdervisible = false;
  } else {
    this.placeholdervisible = true;
  }
}
}
