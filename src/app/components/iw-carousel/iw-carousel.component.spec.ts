import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IwCarouselComponent } from './iw-carousel.component';

describe('IwCarouselComponent', () => {
  let component: IwCarouselComponent;
  let fixture: ComponentFixture<IwCarouselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IwCarouselComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IwCarouselComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
