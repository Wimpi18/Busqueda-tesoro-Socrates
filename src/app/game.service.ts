import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { GameData, GameState, Stage, Team, FinalStageData } from './models';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  private dataUrl = 'assets/data/game-data.json';
  private gameData: GameData | null = null;
  private teamsSubject = new BehaviorSubject<Team[]>([]);
  teams$ = this.teamsSubject.asObservable();

  // Estado del juego
  private gameStateSubject = new BehaviorSubject<GameState>(GameState.TEAM_SELECTION);
  gameState$ = this.gameStateSubject.asObservable();

  private currentTeamSubject = new BehaviorSubject<Team | null>(null);
  currentTeam$ = this.currentTeamSubject.asObservable();

  private currentStageIndex = 0;
  private currentStageSubject = new BehaviorSubject<Stage | null>(null);
  currentStage$ = this.currentStageSubject.asObservable();

  private finalStageSubject = new BehaviorSubject<FinalStageData | null>(null);
  finalStage$ = this.finalStageSubject.asObservable();

  private isYellingSubject = new BehaviorSubject<boolean>(false);
  isYelling$ = this.isYellingSubject.asObservable();

  constructor(private http: HttpClient) {}

  loadData(): Observable<boolean> {
    return this.http.get<GameData>(this.dataUrl).pipe(
      tap((data) => {
        this.gameData = data;
        this.teamsSubject.next(data.teams);
      }),
      map(() => true)
    );
  }

  get Teams(): Team[] {
    return this.gameData ? this.gameData.teams : [];
  }

  selectTeam(teamId: string) {
    const team = this.gameData?.teams.find((t) => t.id === teamId);
    if (team) {
      this.currentTeamSubject.next(team);
      this.startGame();
    }
  }

  startGame() {
    this.currentStageIndex = 0;
    this.updateStage();
    this.gameStateSubject.next(GameState.PLAYING);
  }

  // Simulación de gritar: Mantener presionado el botón
  startSimulatedYell() {
    this.isYellingSubject.next(true);
    console.log('Comenzando a gritar...');
    // Simulamos que deben gritar por 3 segundos para desbloquear
    setTimeout(() => {
      if (this.isYellingSubject.value) {
        this.completeCurrentStage();
        this.isYellingSubject.next(false); // Reset
      }
    }, 3000);
  }

  stopSimulatedYell() {
    // Si sueltan el botón antes de tiempo, se cancela
    if (this.isYellingSubject.value) {
      console.log('Grito cancelado antes de tiempo.');
      this.isYellingSubject.next(false);
    }
  }

  private completeCurrentStage() {
    if (!this.gameData) return;

    if (this.currentStageIndex < this.gameData.stages.length - 1) {
      this.currentStageIndex++;
      this.updateStage();
    } else {
      // Pasamos a la etapa final
      this.gameStateSubject.next(GameState.FINAL_STAGE);
      this.finalStageSubject.next(this.gameData.finalStage);
    }
  }

  private updateStage() {
    if (this.gameData && this.gameData.stages[this.currentStageIndex]) {
      this.currentStageSubject.next(this.gameData.stages[this.currentStageIndex]);
    }
  }

  checkFinalAnswer(answer: string): boolean {
    const cleanAnswer = answer.trim();
    const isCorrect = this.gameData?.finalStage.correctAnswers.includes(cleanAnswer) || false;
    if (isCorrect) {
      this.gameStateSubject.next(GameState.FINISHED);
    }
    return isCorrect;
  }

  getCurrentTeamName(): string {
    return this.currentTeamSubject.value?.name || 'Equipo';
  }
}
