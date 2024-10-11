import { Component } from '@angular/core';
import { LoaderServiceService } from './loader-service.service';
import { LoaderState } from './loader-state';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss'
})
export class LoaderComponent {
  public show = false;
  private subscription!: Subscription;

  constructor(private loaderService: LoaderServiceService) {}

  ngOnInit() {
    this.subscription = this.loaderService.loaderState.subscribe((state: LoaderState) => {
      this.show = state.show; // Corrected the assignment
    });
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe(); // Ensure proper cleanup
    }
  }
}
