import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScaledTextComponent } from './scaled-text.component';

describe('ScaledTextComponent', () => {
  let component: ScaledTextComponent;
  let fixture: ComponentFixture<ScaledTextComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ScaledTextComponent]
    });
    fixture = TestBed.createComponent(ScaledTextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
