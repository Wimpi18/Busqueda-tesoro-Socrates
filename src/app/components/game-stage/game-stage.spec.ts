import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GameStageComponent } from './game-stage.component';

describe('GameStage', () => {
  let component: GameStageComponent;
  let fixture: ComponentFixture<GameStageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GameStageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GameStageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
