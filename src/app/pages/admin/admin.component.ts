import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IwTabComponent } from '../../components/iw-tab/iw-tab.component';
import { AddLocationComponent } from './add-location/add-location.component';
import { AddStakeholderComponent } from './add-stakeholder/add-stakeholder.component';
import { AddStakeholderTypeComponent } from './add-stakeholder-type/add-stakeholder-type.component';
import { AddProjectComponent } from './add-project/add-project.component';
import { HeaderComponent } from '../../components/header/header.component';
import { ConfigComponent } from './config/config.component';
interface Tabs {
  id: number;
  icon: string;
  text: string;
  active: string;
}
@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule,HeaderComponent, FormsModule,IwTabComponent,ConfigComponent,AddLocationComponent,AddStakeholderComponent,AddStakeholderTypeComponent,AddProjectComponent,ReactiveFormsModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent {
  selectedTabId=1;
  tabs: Tabs[] = [
    {
      id: 1,
      icon: 'fas fa-users',
      text: 'Add Company',
      active: 'active',
    },
    {
      id: 2,
      icon: 'fas fa-user',
      text: 'portfolio Preview',
      active: 'inactive',
    },
    {
      id: 3,
      icon: 'fas fa-user',
      text: 'Configurations',
      active: 'inactive',
    },
    {
      id: 4,
      icon: 'fas fa-user',
      text: '',
      active: 'inactive',
    },
  ];
    percentage = 76; // Example: 76% rating
    myForm: FormGroup;

    constructor(private fb: FormBuilder) {
      this.myForm = this.fb.group({
        inputArray: this.fb.array([]), // Initialize an empty FormArray
      });
    }
  
    ngOnInit(): void {
    
    }
 
    get inputArray(): FormArray {
      return this.myForm.get('inputArray') as FormArray;
    }
  
    addInputControl(): void {
      const control = this.fb.control('', Validators.required); // Add control with validators
      this.inputArray.push(control);
    }
  
    removeInputControl(index: number): void {
      this.inputArray.removeAt(index);
    }
  
    onSubmit(): void {
      console.log(this.myForm.value);
    }
  
    // Method to convert percentage to a 5-star rating
    getStarRating(percentage: number): (string)[] {
      const starRating = (percentage / 100) * 5; // Convert percentage to 5-star scale
      const integerPart = Math.floor(starRating); // Full stars
      const fractionPart = starRating % 1; // Fractional part for half star
  
      const result = [];
  
      // Push full stars
      for (let i = 1; i <= integerPart; i++) {
        result.push('full'); // Full star
      }
  
      // Push half star if fractionPart >= 0.5
      if (fractionPart >= 0.5) {
        result.push('half');
      }
  
      // Push remaining empty stars to make 5 stars total
      while (result.length < 5) {
        result.push('empty');
      }
  
      return result;
    }
    selectedTab(value: any) {
      this.selectedTabId=value;
    }
}
