import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent {
 
    percentage = 76; // Example: 76% rating
  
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
    
}
