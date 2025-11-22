import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinalStageComponent } from './final-stage.component';

describe('FinalStage', () => {
  let component: FinalStageComponent;
  let fixture: ComponentFixture<FinalStageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinalStageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinalStageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
