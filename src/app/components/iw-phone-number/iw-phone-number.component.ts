import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IwInputGroupComponent } from '../iw-input-group/iw-input-group.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { IwMultiSelectComponent } from '../iw-multi-select/iw-multi-select.component';
// import { InputControlComponent } from 'src/lib/base/input-control/input-control.component';
interface Options {
  id: any;
  value: string;
}
@Component({
  selector: 'app-iw-phone-number',
  standalone: true,
  imports: [  CommonModule,
    FormsModule,
    ReactiveFormsModule,IwInputGroupComponent,NgSelectModule,IwMultiSelectComponent],
  templateUrl: './iw-phone-number.component.html',
  styleUrl: './iw-phone-number.component.scss'
})
export class IwPhoneNumberComponent
implements OnInit {
  
  @Input() selectedValues: Array<any> = [];
  @Output() modelChange = new EventEmitter();
  @Input() tabIndex = 0;
  @Input() autoFocus = false;
  @Input()
  required = false;
  @Input()
  selectedVal=[]
  @Input()
  disabled = false;
  @Input()
  readonly = false;
  @Input()
  isValid!: string;
  @Input()
  isReadonly = false;
  isDisabledcode=true
  

  @ViewChild('item') nameref: ElementRef | undefined;
  @Output() textboxEvent = new EventEmitter<string>();
  @Input() valueRequired= true;
  @Input() type: string | undefined;
  @Input() placeholder: string | undefined;
  @Input() message: string | undefined;
  @Input() validationMessage: any;
  @Input() className: string | undefined;
  @Input() iconName: string | undefined;
  @Input() id: string | undefined;
  @Input() fieldlabel = '';
  @Input() isSubmitted: boolean | undefined;
  @Input() errorMessage: string | undefined;
  @Input() regex: string | undefined;
  @Input() minlength: number | undefined=10;
  @Input() showStar = true;

  placeholdervisible = true;
  passwordIcon: string | undefined;
  showerror = true;
  fullWidth: string | undefined;
  width: string | undefined;
  validation = 'validation';
  iconname: string | undefined;
  placeholderText: string | undefined;
  countryCodeModel: string = '+91';  // Set default value to '+91'
  countryCodes = [
    { value: '+91', id: '+91' },
    { value: '+1', id: '+1' },
    { value: '+44', id: '+44' },
    { value: '+61', id: '+61' }
  ];
  
  @Input()
  label!: string;
  
  @Input()
  warningMessage!: string;
  @Input()
  helpText!: string;
  @Input() size:any = '';
  cities = [
    {id: 1, name: 'Vilnius'},
    {id: 2, name: 'Kaunas'},
    {id: 3, name: 'Pavilnys', disabled: true},
    {id: 4, name: 'Pabradė'},
    {id: 5, name: 'Klaipėda'}
]; selectedCity: any;


  @Output() clicked: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() focused: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() blured: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() enterPressed: EventEmitter<Event> = new EventEmitter<Event>();
  @Output() keyPress: EventEmitter<KeyboardEvent> = new EventEmitter<KeyboardEvent>();

model!: string;
@ViewChild('itemcoderef') coderef!: ElementRef;
minlengthstring:any;
@Input() value!: string ;

@Input() maxlength = 10;
ngOnInit(): void {
  this.iconname = this.iconName;
  debugger;
  this.countryCodeModel=this.countryCodes[0].value;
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
  this.nameref?.nativeElement.focus();
}
showplaceholder(): void {
  if (this.model) {
    this.placeholdervisible = false;
  } else {
    this.placeholdervisible = true;
  }
  // if(this.valueRequired){
  //   this.textboxEvent.emit(this.model)
  // }
  this.blured.emit(event);
}
togglePassword() {
  // if (this.passwordIcon === 'fas fa-eye-slash') {
  //   this.passwordIcon = 'fas fa-eye';
  //   this.type = 'text';
  // } else {
  //   this.passwordIcon = 'fas fa-eye-slash';
  //   this.type = 'password';
  // }
}
ngOnChanges(changes: SimpleChanges) {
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
