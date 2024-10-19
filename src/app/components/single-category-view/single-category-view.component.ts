import { Component, Input } from '@angular/core';
import { Detail } from '../../interface';

@Component({
  selector: 'app-single-category-view',
  standalone: true,
  imports: [],
  templateUrl: './single-category-view.component.html',
  styleUrl: './single-category-view.component.scss'
})
export class SingleCategoryViewComponent {
  @Input() carouselList:Detail[]= [];
  @Input() heading='';
}
