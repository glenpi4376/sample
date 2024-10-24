import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeSingleCategoryComponent } from './home-single-category.component';

describe('HomeSingleCategoryComponent', () => {
  let component: HomeSingleCategoryComponent;
  let fixture: ComponentFixture<HomeSingleCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeSingleCategoryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HomeSingleCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
