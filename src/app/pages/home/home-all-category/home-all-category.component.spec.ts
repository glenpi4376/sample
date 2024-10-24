import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeAllCategoryComponent } from './home-all-category.component';

describe('HomeAllCategoryComponent', () => {
  let component: HomeAllCategoryComponent;
  let fixture: ComponentFixture<HomeAllCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeAllCategoryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HomeAllCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
