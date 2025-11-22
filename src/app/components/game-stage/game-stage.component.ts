import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { GameService } from '../../game.service';
import { Stage, Team } from '../../models';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-game-stage',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-stage.component.html',
  styleUrls: ['./game-stage.component.scss'],
})
export class GameStageComponent implements OnInit {
  stage$: Observable<Stage | null>;
  team$: Observable<Team | null>;
  isYelling$: Observable<boolean>;
  currentStage$: Observable<Stage | null>;

  constructor(private gameService: GameService) {
    this.stage$ = this.gameService.currentStage$;
    this.team$ = this.gameService.currentTeam$;
    this.isYelling$ = this.gameService.isYelling$;
    this.currentStage$ = this.gameService.currentStage$;
  }

  ngOnInit(): void {}

  startYelling() {
    this.gameService.startSimulatedYell();
  }

  stopYelling() {
    this.gameService.stopSimulatedYell();
  }
}
