import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessScreenComponent } from './success-screen.component';

describe('SuccessScreen', () => {
  let component: SuccessScreenComponent;
  let fixture: ComponentFixture<SuccessScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuccessScreenComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SuccessScreenComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
