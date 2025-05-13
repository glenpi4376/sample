import { Component, EventEmitter, Input, Output, TemplateRef } from '@angular/core';

@Component({
  selector: 'app-iw-sideoverlay',
  standalone: true,
  imports: [],
  templateUrl: './iw-sideoverlay.component.html',
  styleUrl: './iw-sideoverlay.component.scss'
})
export class IwSideoverlayComponent {
  @Input() isOpen: boolean = false;
  @Input() headerTemplate!: TemplateRef<any>;
  @Input() bodyTemplate!: TemplateRef<any>;
  @Input() footerTemplate!: TemplateRef<any>;

  @Output() closeOverlay = new EventEmitter<void>();

  close(): void {
    this.closeOverlay.emit();
  }
}