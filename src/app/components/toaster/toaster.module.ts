import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToasterComponent } from './toaster.component';

@NgModule({
  imports: [
    CommonModule,
    ToasterComponent
  ],
  exports: [ToasterComponent]
})
export class ToasterModule { }
