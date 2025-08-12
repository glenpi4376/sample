import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TermsOfPtUseComponent } from './terms-of-pt-use.component';

describe('TermsOfPtUseComponent', () => {
  let component: TermsOfPtUseComponent;
  let fixture: ComponentFixture<TermsOfPtUseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TermsOfPtUseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TermsOfPtUseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
