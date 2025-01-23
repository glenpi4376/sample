import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
interface Tabs {
  id: number;
  icon: string;
  text: string;
  active: string;
}
@Component({
  selector: 'app-iw-tab',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './iw-tab.component.html',
  styleUrl: './iw-tab.component.scss'
})
export class IwTabComponent {
  @Output() selectedTabName = new EventEmitter<number>();
  @Input()
  tabs: Array<Tabs> = [];
  @Input()
  dataTarget!: string;
  constructor() {}
  ngOnInit(): void {}
  selectedTab(tabSelected: any) {
    this.selectedTabName.emit(tabSelected.id);
    this.tabs.forEach((tab) => {
      if (tab.id == tabSelected.id) {
        tab.active = 'active';
      } else {
        tab.active = 'inactive';
      }
    });
  }
}
