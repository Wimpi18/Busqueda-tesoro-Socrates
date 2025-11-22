import { Component, NgZone, OnInit } from '@angular/core';
import { GameService } from './game.service';
import { GameState } from './models';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { TeamSelectorComponent } from './components/team-selector/team-selector.component';
import { GameStageComponent } from './components/game-stage/game-stage.component';
import { FinalStageComponent } from './components/final-stage/final-stage.component';
import { SuccessScreenComponent } from './components/success-screen/success-screen.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    TeamSelectorComponent,
    GameStageComponent,
    FinalStageComponent,
    SuccessScreenComponent,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  GameState = GameState;
  gameState$: Observable<GameState>;
  dataLoaded = false;

  constructor(private gameService: GameService, private zone: NgZone) {
    this.gameState$ = this.gameService.gameState$;
  }

  ngOnInit() {
    this.gameService.loadData().subscribe({
      next: (success) => {
        console.log('✅ Datos recibidos. Forzando actualización de zona...');

        this.zone.run(() => {
          this.dataLoaded = true;
        });
      },
      error: (err) => console.error(err),
    });
  }
}
