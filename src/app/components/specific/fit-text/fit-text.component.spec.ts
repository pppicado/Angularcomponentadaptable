import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FitTextComponent } from './fit-text.component';

describe('FitTextComponent', () => {
  let component: FitTextComponent;
  let fixture: ComponentFixture<FitTextComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FitTextComponent]
    });
    fixture = TestBed.createComponent(FitTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
