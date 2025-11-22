import { Component, OnInit } from '@angular/core';
import { Team } from '../../models';
import { GameService } from '../../game.service';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-team-selector',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <h2>Selecciona tu Equipo</h2>
      <div class="team-list">
        <button *ngFor="let team of teams$ | async" (click)="selectTeam(team)" class="scout-btn">
          {{ team.name }}
        </button>
      </div>
    </div>
  `,
  styles: [
    `
      .team-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-top: 20px;
      }
    `,
  ],
})
export class TeamSelectorComponent implements OnInit {
  teams$: Observable<Team[]>; 

  constructor(private gameService: GameService) {
    this.teams$ = this.gameService.teams$;
  }

  ngOnInit() {}

  selectTeam(team: Team) {
    this.gameService.selectTeam(team.id);
  }
}